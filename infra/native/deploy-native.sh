#!/usr/bin/env bash
# Deploy GoCast on a native host. The nginx/php-fpm counterpart of
# the containerised stack's deploy.sh, which is gone.
#
#   sudo bash infra/native/deploy-native.sh
#   sudo FULL_DEPLOY=1 bash infra/native/deploy-native.sh   # ignore the diff, run every step
#
# Must run as root: it reloads systemd services and drops to $RUN_USER via
# `sudo -u` for everything that touches the app tree — so a deploy never
# leaves root-owned files that php-fpm cannot write.
#
# Incremental by default. The commit of the last SUCCESSFUL deploy is kept in
# $DEPLOYED_REF_FILE, and each step below runs only when the files it depends
# on changed between that commit and the new HEAD:
#
#   api/composer.lock changed      -> composer install
#   api/package-lock.json changed  -> npm ci (admin assets)
#   api/resources, vite.config     -> vite build (admin assets)
#   api/database/migrations        -> mysqldump, then migrate
#   anything under api/            -> queue + scheduler stopped for the deploy,
#                                     config/route/event cache, php-fpm reload
#   client/package-lock.json       -> npm ci (client)
#   anything under client/         -> next build, client restart
#
# A deploy that changed nothing in a tree does not touch that tree's services,
# so a client-only change never reloads php-fpm and an API-only change never
# restarts the Next server. FULL_DEPLOY=1 runs everything — use it after a
# hand edit to api/.env (config:cache bakes it in, and .env is not in git), or
# when the ref file is missing or stale.
#
# Two things are not in git and still have to be watched:
#   - the composer autoloader is built --classmap-authoritative, which turns
#     off PSR-4 lookup, so any api/ change re-dumps it even when composer.lock
#     did not move — otherwise a new class is simply "not found";
#   - infra/native/env/domains.env feeds NEXT_PUBLIC_* into the client bundle,
#     so its hash is stamped next to the ref file and a change forces a client
#     rebuild (the vhosts it also feeds are still setup-native.sh's job).
#
# On failure the code goes back to the last SUCCESSFUL deploy (the ref file),
# not merely to whatever HEAD was before the pull — a retry after an aborted
# deploy would otherwise "roll back" to a commit that never ran.
#
# Host provisioning (nginx, php-fpm pool, systemd units, icecast, ufw) is NOT
# part of the deploy — except the queue worker units, which install_worker_units
# below keeps in step with the code (and puts back on a rollback), because the
# queues they serve change with it: a job moved to a queue no worker serves
# just never runs. setup-native.sh re-renders the vhosts from port-80
# templates and wipes the :443 blocks certbot added in place; run it by hand
# when host config changes, then re-run certbot:
#   sudo bash infra/native/setup-native.sh
#   sudo certbot --nginx --cert-name <name>
#
# On-air station containers are NOT restarted by the deploy either. The
# reconcile step at the end starts containers that should be running but are
# not, and leaves healthy ones alone. After a change to the Liquidsoap image
# or the .liq template, restart them by hand (~3s blip per station, live DJs
# are disconnected):
#   sudo -u $RUN_USER php api/artisan stations:relaunch
#
# Safety model:
#   1. A mysqldump taken BEFORE migrations run.
#   2. A health gate after the swap.
#   3. Code rolls back automatically; the DATABASE deliberately does not.
#      `migrate:rollback` unattended is how a failed deploy becomes data
#      loss — a down() that drops a column discards what was in it. The dump
#      path is printed instead so a human decides.
#
# The ordering here is not arbitrary. New code is live the moment `git pull`
# writes it, not when a service restarts:
#   - every scheduler tick is a fresh `schedule:run` process that loads
#     whatever is on disk, and a queue worker lazy-loads any class it has not
#     touched yet. Both are STOPPED right after the pull and started again
#     once migrations and caches are done — before the asset and client
#     builds, so their outage is composer plus migrate. A reconcile pass that
#     ran the new code against the old schema once halted station recreates
#     for an hour.
#   - php-fpm runs with opcache.validate_timestamps=1, so web requests serve
#     the new files ~2s after the pull. They cannot be stopped without taking
#     down the station callbacks live DJs connect through, so instead the
#     migration runs straight after composer, BEFORE the slow asset and client
#     builds. The window shrinks to the composer step.
# That second point only holds if migrations are ADDITIVE: during the builds
# the OLD code that is still loaded runs against the NEW schema, and old code
# ignores a column it does not know but breaks on one that was dropped or
# renamed. So add first, remove later — drop or rename a column in a later
# deploy, once no deployed code reads it.
#
# php-fpm is reloaded (not restarted) so in-flight uploads finish on the old
# workers.

set -euo pipefail

cd "$(dirname "$0")/../.."
REPO_ROOT="$(pwd)"
NATIVE="$REPO_ROOT/infra/native"

DOMAINS="$NATIVE/env/domains.env"
[[ -f "$DOMAINS" ]] || { echo "!! missing $DOMAINS"; exit 1; }
# shellcheck disable=SC1090
set -a; source "$DOMAINS"; set +a

if [[ $EUID -ne 0 ]]; then
  echo "!! Run with sudo — this reloads systemd services." >&2
  exit 1
fi

BACKUP_DIR="${BACKUP_DIR:-/var/backups/gocast}"
BACKUP_KEEP="${BACKUP_KEEP:-10}"
DEPLOYED_REF_FILE="${DEPLOYED_REF_FILE:-/var/lib/gocast/deployed-ref}"
DEPLOYED_ENV_FILE="${DEPLOYED_ENV_FILE:-${DEPLOYED_REF_FILE}.env-sha256}"

PREVIOUS_REF="$(git rev-parse HEAD)"
# The last commit that deployed cleanly, if the ref file names one. This is
# what a failed deploy rolls back to; PREVIOUS_REF is only the fallback.
LAST_GOOD_REF=""
if [[ -f "$DEPLOYED_REF_FILE" ]] && git cat-file -e "$(cat "$DEPLOYED_REF_FILE")^{commit}" 2>/dev/null; then
  LAST_GOOD_REF="$(cat "$DEPLOYED_REF_FILE")"
fi
DOMAINS_SHA="$(sha256sum "$DOMAINS" | cut -d' ' -f1)"
DB_DUMP=""
COMPOSER_RAN=0
API_CHANGED=0
CLIENT_CHANGED=0
CLIENT_BUILD_STARTED=0

# The queue workers, one per queue (see the --queue comment in
# gocast-queue.service for why none serves two), and every unit the deploy
# stops and starts. Split on 2026-10-10.
QUEUE_UNITS=(gocast-queue gocast-realtime gocast-analysis)
WORKER_UNITS=("${QUEUE_UNITS[@]}" gocast-scheduler)

# WORKER_UNITS minus any not installed on this host. After a rollback to a
# commit that predates a worker, install_worker_units removes its unit, and a
# systemctl start/stop naming a missing unit fails for all of them.
present_workers() {
  local unit
  for unit in "${WORKER_UNITS[@]}"; do
    [[ -f "/etc/systemd/system/${unit}.service" ]] && echo "$unit"
  done
  return 0
}

# Everything that touches the app tree runs as the service user, so a deploy
# never leaves root-owned files that php-fpm then cannot write. This is the
# most common way a native Laravel deploy breaks a day later: bootstrap/cache
# ends up root-owned and the next config:cache fails at 3 AM.
as_app() { sudo -u "$RUN_USER" -H "$@"; }

# `sudo` resets the environment, and `config:cache` stops Laravel from
# loading .env — so without passing DOCKER_HOST explicitly, the
# stations:reconcile step below would fall back to /var/run/docker.sock and
# be denied. Same root cause as the env[] block in the php-fpm pool; this is
# the CLI half of it.
artisan() {
  as_app env "DOCKER_HOST=${DOCKER_HOST_ADDR}" php "$REPO_ROOT/api/artisan" "$@"
}

# next build + the standalone assembly, for the deploy and for a rollback
# that has to rebuild the client it half-replaced. Returns non-zero on any
# failed step; the caller decides what that means.
build_client() {
  as_app env -C "$REPO_ROOT/client" \
    NEXT_TELEMETRY_DISABLED=1 \
    NODE_ENV=production \
    NEXT_PUBLIC_API_URL="https://${API_HOST}/api" \
    NEXT_PUBLIC_APP_URL="https://${APP_HOST}" \
    NEXT_PUBLIC_ICECAST_URL="https://${ICECAST_HOST}" \
    NEXT_PUBLIC_PUSHER_KEY="${NEXT_PUBLIC_PUSHER_KEY:-}" \
    NEXT_PUBLIC_PUSHER_HOST="${NEXT_PUBLIC_PUSHER_HOST:-main.pusher.ably.net}" \
    NEXT_PUBLIC_PUSHER_PORT="${NEXT_PUBLIC_PUSHER_PORT:-443}" \
    NEXT_PUBLIC_BROADCAST_AUTH_URL="https://${API_HOST}/broadcasting/auth" \
    NEXT_PUBLIC_SENTRY_DSN="${NEXT_PUBLIC_SENTRY_DSN:-}" \
    NEXT_PUBLIC_LAVA_SUBSCRIPTION_URL="${NEXT_PUBLIC_LAVA_SUBSCRIPTION_URL:-}" \
    NEXT_PUBLIC_LAVA_PRODUCT_URL="${NEXT_PUBLIC_LAVA_PRODUCT_URL:-}" \
    SENTRY_AUTH_TOKEN="${SENTRY_AUTH_TOKEN:-}" \
    npm run build || return 1

  # `output: "standalone"` emits a self-contained server.js, but Next does NOT
  # copy public/ or .next/static into it — the Dockerfile did that in its
  # final COPY layer, and nothing does it for us here. Without this the site
  # renders HTML with no CSS, no JS chunks and no images, which reads as a
  # broken build rather than a missing copy.
  as_app rm -rf "$REPO_ROOT/client/.next/standalone/public" \
                "$REPO_ROOT/client/.next/standalone/.next/static"
  as_app cp -r "$REPO_ROOT/client/public"       "$REPO_ROOT/client/.next/standalone/public" || return 1
  as_app cp -r "$REPO_ROOT/client/.next/static" "$REPO_ROOT/client/.next/standalone/.next/static" || return 1

  # Next's image optimizer writes optimized AVIF/WebP variants here. The unit
  # runs under ProtectSystem=strict and opens exactly this path in
  # ReadWritePaths, so it has to exist -- and `npm run build` recreates
  # standalone/ from scratch, so it has to be recreated on every deploy.
  # Without it the optimizer re-encodes every image on every request forever.
  as_app mkdir -p "$REPO_ROOT/client/.next/standalone/.next/cache" || return 1
}

rollback() {
  local target="${LAST_GOOD_REF:-$PREVIOUS_REF}"
  echo ""
  echo "!! Deploy failed — rolling back code to ${target:0:8}"
  git reset --hard "$target"
  if [[ $COMPOSER_RAN -eq 1 ]]; then
    as_app composer install --no-dev --no-interaction --prefer-dist \
      --optimize-autoloader --classmap-authoritative \
      --working-dir="$REPO_ROOT/api" || true
  elif [[ $API_CHANGED -eq 1 ]]; then
    as_app composer dump-autoload --no-dev --optimize --classmap-authoritative \
      --working-dir="$REPO_ROOT/api" || true
  fi
  artisan config:cache || true
  systemctl reload "php${PHP_VERSION}-fpm" || true
  # The units back to the rolled-back code's too, or its jobs could land on a
  # queue the new units no longer serve.
  install_worker_units || true
  systemctl restart $(present_workers) || true
  # `next build` overwrites .next in place, so once it has started the tree
  # on disk is neither the old build nor a whole new one. Resetting the
  # source does not bring the old bundle back; only a rebuild does. Until it
  # has started, the running client is untouched and is left alone.
  if [[ $CLIENT_BUILD_STARTED -eq 1 ]]; then
    echo "!! Rebuilding the client from ${target:0:8}"
    if build_client; then
      systemctl restart gocast-client || true
    else
      echo "!! Client rebuild failed too — gocast-client was NOT restarted and is"
      echo "   serving whatever is in client/.next. Fix and re-run with FULL_DEPLOY=1."
    fi
  fi
  if [[ -n "$DB_DUMP" ]]; then
    echo ""
    echo "  Migrations were NOT reverted. To undo this deploy's schema"
    echo "  changes, restore the pre-migration dump by hand:"
    echo "    gunzip -c $DB_DUMP | mysql -u<user> -p ${DB_DATABASE:-gocast}"
  fi
  exit 1
}

echo "==> Pulling latest source"
git pull --ff-only
NEW_REF="$(git rev-parse HEAD)"

# ---------------------------------------------------------------------------
# Work out what changed since the last successful deploy. The base is the ref
# file, not $PREVIOUS_REF: a deploy that aborted after the pull leaves HEAD
# already moved, and diffing against it would skip every step on the retry.
# ---------------------------------------------------------------------------
BASE_REF=""
if [[ "${FULL_DEPLOY:-0}" == "1" ]]; then
  echo "==> FULL_DEPLOY=1 — running every step"
elif [[ -n "$LAST_GOOD_REF" ]]; then
  BASE_REF="$LAST_GOOD_REF"
  echo "==> Last successful deploy: ${BASE_REF:0:8} — deploying ${BASE_REF:0:8}..${NEW_REF:0:8}"
else
  echo "==> No record of a previous deploy ($DEPLOYED_REF_FILE) — running every step"
fi

# changed <path>... — true when any of the paths differ between the last
# deployed commit and HEAD. With no base, everything counts as changed.
changed() {
  [[ -z "$BASE_REF" ]] && return 0
  ! git diff --quiet "$BASE_REF" "$NEW_REF" -- "$@"
}

changed api/    && API_CHANGED=1
changed client/ && CLIENT_CHANGED=1

# The queue workers' units are rendered here, not only by setup-native.sh: the
# code decides which queue a job goes on and the unit decides which queues get
# served, so the two must move together. Rendered with the same placeholders
# setup-native.sh uses (all from domains.env, sourced above); installed only
# when the rendered text differs, so an ordinary deploy leaves them alone. A
# unit whose template is not in this tree (a rollback past the commit that
# added it) is stopped and removed. Returns 0 when it changed anything.
install_worker_units() {
  local unit src target rendered installed=1
  for unit in "${QUEUE_UNITS[@]}"; do
    src="$NATIVE/systemd/${unit}.service"
    target="/etc/systemd/system/${unit}.service"
    if [[ ! -f "$src" ]]; then
      if [[ -f "$target" ]]; then
        systemctl disable --now "$unit" >/dev/null 2>&1 || true
        rm -f "$target"
        echo "  ✓ removed ${unit}.service (not in this commit)"
        installed=0
      fi
      continue
    fi
    rendered="$(sed -e "s|__APP_ROOT__|${APP_ROOT}|g" \
                    -e "s|__RUN_USER__|${RUN_USER}|g" \
                    -e "s|__DOCKER_HOST__|${DOCKER_HOST_ADDR}|g" \
                    "$src")"
    if [[ "$rendered" != "$(cat "$target" 2>/dev/null)" ]]; then
      printf '%s\n' "$rendered" > "$target"
      echo "  ✓ installed ${unit}.service"
      installed=0
    fi
  done
  if [[ $installed -eq 0 ]]; then
    systemctl daemon-reload
    for unit in "${QUEUE_UNITS[@]}"; do
      [[ -f "$NATIVE/systemd/${unit}.service" ]] && systemctl enable "$unit" >/dev/null 2>&1
    done
  fi
  return $installed
}

echo "==> Queue worker units"
if install_worker_units; then
  # Installed but not yet running the new unit text. When api/ changed, the
  # stop/start below picks it up; otherwise restart them here.
  [[ $API_CHANGED -eq 0 ]] && systemctl restart $(present_workers)
else
  echo "  · unchanged"
fi

# The scheduler and queue worker would otherwise run the just-pulled code
# against the old schema until the migration below (see the header). Stopped
# here, started again after the caches are rebuilt. The EXIT trap brings them
# back on any path out of the script — `set -e`, a refused backup, rollback —
# so a failed deploy never leaves them down.
WORKERS_STOPPED=0
start_workers() {
  if [[ $WORKERS_STOPPED -eq 1 ]]; then
    systemctl start $(present_workers) || true
    WORKERS_STOPPED=0
  fi
}
trap start_workers EXIT

if [[ $API_CHANGED -eq 1 ]]; then
  echo "==> Stopping the queue worker and scheduler for the deploy"
  WORKERS_STOPPED=1
  systemctl stop $(present_workers)
fi

# domains.env is gitignored, so `changed` cannot see it — but NEXT_PUBLIC_*
# are baked into the client bundle from it. Compare against the hash stamped
# by the last successful deploy; no stamp counts as changed.
ENV_CHANGED=0
if [[ -n "$BASE_REF" ]]; then
  if [[ ! -f "$DEPLOYED_ENV_FILE" || "$(cat "$DEPLOYED_ENV_FILE")" != "$DOMAINS_SHA" ]]; then
    ENV_CHANGED=1
    CLIENT_CHANGED=1
    echo "  domains.env changed since the last deploy — the client will be rebuilt"
  fi
fi

if [[ $API_CHANGED -eq 0 && $CLIENT_CHANGED -eq 0 ]]; then
  echo "  nothing under api/ or client/ changed — services will not be touched"
fi

# Things this script deliberately does not apply. Say so up front, so the
# manual step is not discovered from a symptom a day later.
MANUAL_STEPS=()
if changed infra/native || [[ $ENV_CHANGED -eq 1 ]]; then
  MANUAL_STEPS+=("host config under infra/native/ (or domains.env) changed — after this deploy run:
       sudo bash infra/native/setup-native.sh && sudo certbot --nginx --cert-name <name>")
fi
if changed infra/native/station-router; then
  MANUAL_STEPS+=("the station router changed — it carries the njs module the encoder
       ingest routing needs, and its nginx version is pinned to the module's:
       sudo bash infra/native/setup-native.sh      # rebuilds and restarts it
       (a restart drops any encoder mid-broadcast; the studio path is unaffected
        only if the router itself does not restart, which it will)")
fi
if changed infra/liquidsoap; then
  MANUAL_STEPS+=("the Liquidsoap image under infra/liquidsoap/ changed — rebuild it:
       docker build -t gocast/liquidsoap:latest infra/liquidsoap/
       stations:reconcile then moves each station onto it once nobody is live")
fi
# No step for a .liq template or supervisor change: stations:reconcile (below,
# and every minute) recreates each outdated station once nobody is
# broadcasting into it, a few per pass. `stations:relaunch` is still there to
# force it, at the cost of cutting live shows off.
if [[ ${#MANUAL_STEPS[@]} -gt 0 ]]; then
  echo ""
  for step in "${MANUAL_STEPS[@]}"; do echo "  !! $step"; done
  echo ""
fi

# ---------------------------------------------------------------------------
# Pre-migration dump. Local and gzip-only — deliberately NOT the S3 path
# backup.sh takes, because this has to work on a host where object storage
# is misconfigured, which is exactly when you most want a safety net.
# Only taken when there are migrations to run — that is the only step here
# that can change the schema.
# ---------------------------------------------------------------------------
MIGRATE=0; changed api/database/migrations && MIGRATE=1

if [[ $MIGRATE -eq 0 ]]; then
  echo "==> No new migrations — skipping backup"
elif [[ "${SKIP_DB_BACKUP:-0}" == "1" ]]; then
  echo "==> Skipping pre-migration backup (SKIP_DB_BACKUP=1)"
elif ! command -v mysqldump >/dev/null 2>&1; then
  echo "!! mysqldump not found — refusing to migrate without a backup."
  echo "   apt install mysql-client, or re-run with SKIP_DB_BACKUP=1."
  exit 1
else
  echo "==> Backing up the database"
  # Credentials come from api/.env — the same file the app reads, so there
  # is no second place for them to drift out of sync.
  set -a; source "$REPO_ROOT/api/.env"; set +a
  mkdir -p "$BACKUP_DIR"
  DB_DUMP="$BACKUP_DIR/pre-deploy-$(date -u +%Y%m%dT%H%M%SZ).sql.gz"
  mysqldump --single-transaction --routines --triggers --quick \
    -h "${DB_HOST:-127.0.0.1}" -P "${DB_PORT:-3306}" \
    -u"${DB_USERNAME:?}" -p"${DB_PASSWORD:?}" "${DB_DATABASE:?}" \
    | gzip > "$DB_DUMP"
  echo "  ✓ $DB_DUMP ($(du -h "$DB_DUMP" | cut -f1))"
  ls -t "$BACKUP_DIR"/pre-deploy-*.sql.gz 2>/dev/null \
    | tail -n +$((BACKUP_KEEP + 1)) | xargs -r rm --
fi

if changed api/composer.lock api/composer.json; then
  echo "==> PHP dependencies"
  COMPOSER_RAN=1
  as_app composer install --no-dev --no-interaction --prefer-dist \
    --optimize-autoloader --classmap-authoritative \
    --working-dir="$REPO_ROOT/api" || rollback
elif [[ $API_CHANGED -eq 1 ]]; then
  # --classmap-authoritative means the autoloader never falls back to
  # scanning the filesystem, so a class added in this deploy is unknown to
  # it until the classmap is regenerated — and "Class App\... not found"
  # on the first request is how that shows up. Dependencies are untouched;
  # only the map is rebuilt.
  echo "==> PHP dependencies unchanged — refreshing the class map"
  as_app composer dump-autoload --no-dev --optimize --classmap-authoritative \
    --working-dir="$REPO_ROOT/api" || rollback
else
  echo "==> PHP dependencies unchanged"
fi

# Straight after composer, before the asset and client builds: php-fpm is
# already serving the pulled code, so every minute spent building is a minute
# of web requests against the old schema (see the header). Not before
# composer — a migration may need a class or package this deploy added.
# Stopping the scheduler kills any runInBackground() pass mid-flight, before
# it releases its withoutOverlapping lock — and an orphaned lock silences that
# command until it expires. Nothing can legitimately hold one while the
# scheduler is down, so clear them all. After composer, so the app boots
# against a class map that matches the pulled code.
if [[ $WORKERS_STOPPED -eq 1 ]]; then
  artisan schedule:clear-cache || rollback
fi

if [[ $MIGRATE -eq 1 ]]; then
  echo "==> Migrations"
  artisan migrate --force || rollback
fi

# API caches, php-fpm and the workers go live straight after the migration.
# The admin asset and client builds below take minutes and nothing here
# depends on them.
if [[ $API_CHANGED -eq 1 ]]; then
  echo "==> Storage symlink"
  # --relative is required. An absolute link created while the app still ran
  # in a container points at /app/storage/app/public, which does not exist on
  # the host; the symptom is every piece of station artwork 404ing while the
  # files are plainly there on disk.
  artisan storage:link --relative || true

  echo "==> Caching config, routes, events"
  # view:clear matters as much as the caches below. Compiled Blade lives in
  # storage/framework/views keyed by source path, so a template that still
  # compiles is never re-compiled -- even when the classes it referenced are
  # gone. Removing Filament left a compiled welcome.blade.php calling
  # Livewire\Mechanisms\ExtendBlade, which 500'd the API root until cleared.
  artisan view:clear   || rollback
  artisan config:clear || rollback
  artisan config:cache || rollback
  artisan route:cache  || rollback
  artisan event:cache  || rollback

  echo "==> Reloading API services"
  # reload, not restart: in-flight requests (a 100 MB upload takes minutes)
  # finish on the old workers while new ones pick up the new code.
  systemctl reload "php${PHP_VERSION}-fpm" || rollback
  # Stopped right after the pull; the schema and caches now match the code.
  # Started here rather than at the end so the asset and client builds below
  # are not part of their outage.
  WORKERS_STOPPED=0
  systemctl start $(present_workers) || rollback
fi


# api/ has its own Vite build (resources/css/admin.css + app.js) that emits
# public/build/manifest.json. The Blade admin panel calls @vite(), which
# throws "Vite manifest not found" without it -- so every route under /admin
# 500s on a fresh checkout. Separate from the client build below: different
# package.json, different bundler, different output tree. Tailwind scans the
# Blade views for class names, so all of resources/ is an input, not just
# css/ and js/.
if changed api/package-lock.json api/package.json; then
  echo "==> Admin asset dependencies"
  # NOT NODE_ENV=production here. npm reads it and omits devDependencies --
  # and api/package.json lists vite, tailwind and the laravel plugin as dev
  # deps, which is correct (they are build tools, not runtime deps). Setting
  # it wipes node_modules and installs nothing usable, and the build below
  # then dies on "sh: 1: vite: not found". --include=dev also overrides a
  # global `npm config set production true` on the host. The build itself
  # still runs with NODE_ENV=production, which is what Tailwind and Vite
  # actually read for minification.
  as_app env -C "$REPO_ROOT/api" npm ci --include=dev || rollback
fi
if changed api/resources api/vite.config.js api/package-lock.json api/package.json; then
  echo "==> Building the admin assets"
  as_app env -C "$REPO_ROOT/api" NODE_ENV=production npm run build || rollback
  echo "  ✓ public/build"
else
  echo "==> Admin assets unchanged"
fi

# ---------------------------------------------------------------------------
# NEXT_PUBLIC_* are INLINED INTO THE BROWSER BUNDLE at build time. They are
# build-time env, not runtime env: setting them in the systemd unit does
# nothing at all, because the strings are already baked into the emitted
# JavaScript. This is the single most confusing thing about deploying this
# client — a wrong API URL cannot be fixed by editing a service file.
# ---------------------------------------------------------------------------
if changed client/package-lock.json client/package.json; then
  echo "==> Client dependencies"
  as_app env -C "$REPO_ROOT/client" \
    NEXT_TELEMETRY_DISABLED=1 \
    npm ci || rollback
fi
if [[ $CLIENT_CHANGED -eq 1 ]]; then
  echo "==> Building the client"
  CLIENT_BUILD_STARTED=1
  build_client || rollback
  echo "  ✓ standalone bundle assembled"
else
  echo "==> Client unchanged"
fi

if [[ $CLIENT_CHANGED -eq 1 ]]; then
  echo "==> Restarting the client"
  systemctl restart gocast-client || rollback
fi

echo "==> Health gate"
# Local check against the internal vhost, so this passes or fails on the app
# itself rather than on DNS or TLS.
for i in $(seq 1 20); do
  if curl -fsS --max-time 3 "http://127.0.0.1:${INTERNAL_API_PORT}/up" >/dev/null 2>&1; then
    echo "  ✓ api healthy"
    break
  fi
  [[ $i -eq 20 ]] && { echo "  ✗ api never came up"; rollback; }
  sleep 3
done

echo "==> Relay"
# The Free-plan ingest (relay/, docs/RELAY-SERVICE-PLAN.md). Built only when
# relay/ changed, in a throwaway golang container so the host needs no Go,
# and as $RUN_USER so nothing in the tree ends up root-owned.
#
# The deploy installs it (renamed into place); the copies then move onto it
# by themselves, one at a time, each handing its live sessions, Free and
# Pro, to the other copy without anyone noticing (relay/internal/relay/
# handoff.go). relay-rollover.sh only watches, and puts the previous binary
# back if a copy cannot start. Copies from before hand-offs move the old
# way: Free studios reconnect to the other copy within milliseconds,
# container shows are left to end on their own first.
#
# Independent of the API: a relay that fails to come up puts the previous
# binary back and is reported below, but does not roll back this deploy.
RELAY_PORTS=(8095 8096)
RELAY_GO_IMAGE="golang:1.27.3"
build_relay() {
  local bin="$REPO_ROOT/relay/bin"
  # install -d as root, not `as_app mkdir`: this script's `git pull` runs as
  # root, so relay/ itself is root-owned the first time it arrives.
  install -d -o "$RUN_USER" -g "$RUN_USER" "$bin" "$bin/.new" "$REPO_ROOT/relay/.cache"
  docker run --rm \
    --user "$(id -u "$RUN_USER"):$(id -g "$RUN_USER")" \
    -v "$REPO_ROOT/relay:/src" -w /src \
    -e CGO_ENABLED=0 -e GOFLAGS=-mod=readonly \
    -e GOCACHE=/src/.cache/build -e GOMODCACHE=/src/.cache/mod -e HOME=/tmp \
    "$RELAY_GO_IMAGE" \
    sh -c 'go build -trimpath -ldflags="-s -w" -o bin/.new/gocast-relay ./cmd/relay &&
           go build -trimpath -ldflags="-s -w" -o bin/.new/gocast-standby ./cmd/standby'
}
# Rebuilt when the binary on disk was not built from this tree, not when
# relay/ changed since the last deploy: a failed build does not fail the
# deploy, so a diff-based check would never retry it.
RELAY_TREE="$(git rev-parse HEAD:relay)"
RELAY_STAMP="$REPO_ROOT/relay/bin/.built-tree"
if [[ "${FULL_DEPLOY:-0}" == "1" || ! -x "$REPO_ROOT/relay/bin/gocast-relay" \
      || "$(cat "$RELAY_STAMP" 2>/dev/null)" != "$RELAY_TREE" ]]; then
  if ! build_relay; then
    MANUAL_STEPS+=("the relay failed to BUILD — the running relay was left alone. Rebuild by hand
      and see the error above: sudo FULL_DEPLOY=1 bash infra/native/deploy-native.sh")
  else
    bin="$REPO_ROOT/relay/bin"
    # The build is reproducible (-trimpath), so an unchanged standby feeder
    # comes out byte-identical and is not restarted at all.
    STANDBY_CHANGED=0
    cmp -s "$bin/.new/gocast-standby" "$bin/gocast-standby" 2>/dev/null || STANDBY_CHANGED=1
    for name in gocast-relay gocast-standby; do
      [[ -f "$bin/$name" ]] && as_app cp -p "$bin/$name" "$bin/$name.prev"
      # rename(2): a running process keeps the inode it started from.
      as_app mv -f "$bin/.new/$name" "$bin/$name"
    done
    echo "$RELAY_TREE" | as_app tee "$RELAY_STAMP" >/dev/null
    if [[ ! -f /etc/systemd/system/gocast-relay@.service ]]; then
      MANUAL_STEPS+=("the relay is built but not installed — run setup-native.sh once")
    else
      # BEFORE the relay copies, not after: a restart drops whoever is on
      # /standby at that instant, and right after a relay copy restarts that is
      # every listener of its studios, still reconnecting. Now it is only the
      # listeners of a source that happens to be down.
      if [[ $STANDBY_CHANGED -eq 1 ]]; then
        systemctl restart gocast-standby || true
        echo "  ✓ gocast-standby restarted (new build)"
      fi
      # One at a time and without cutting a live container show: see
      # relay-rollover.sh. Copies that predate self-rollover get the old
      # hard rolling restart there.
      rc=0
      bash "$NATIVE/relay-rollover.sh" "$bin" "$RUN_USER" "${RELAY_PORTS[@]}" || rc=$?
      case $rc in
        0) ;;
        10) MANUAL_STEPS+=("the relay is still rolling over (a copy is keeping container shows on air until they end) —
      nothing to do; check later with: curl -s 127.0.0.1:18095/healthz; curl -s 127.0.0.1:18096/healthz") ;;
        11) MANUAL_STEPS+=("✗ a relay copy is STUCK on the old build: not on the new one after the whole watch, and no
      container show explains it. Look at: curl -s 127.0.0.1:18095/healthz; curl -s 127.0.0.1:18096/healthz;
      journalctl -u gocast-relay@8095 -u gocast-relay@8096 -n 50") ;;
        *) rm -f "$RELAY_STAMP"
           MANUAL_STEPS+=("the new relay binary could not start and was rolled back:
      journalctl -u gocast-relay@8095 -u gocast-relay@8096 -n 50") ;;
      esac
    fi
  fi
else
  echo "  · unchanged"
fi

echo "==> Checking the studio ingest route"
# LIQUIDSOAP_INGEST_URL decides where Pro studios connect. Pointing it at the
# relay before nginx routes /relay/broadcast/ to it (setup-native.sh does not
# run on deploys; the vhost is edited by hand) or before the relay can serve
# it turns every Pro go-live into a 404 or 502.
INGEST_URL="$(sed -n 's/^LIQUIDSOAP_INGEST_URL=//p' "$REPO_ROOT/api/.env" | tail -1 | tr -d '"')"
if [[ "$INGEST_URL" == */relay/broadcast/* ]]; then
  source "$NATIVE/relay-health.sh" # relay_health, relay_string
  # Does nginx route /relay/broadcast/ to the relay? Asked of nginx itself,
  # not read from its config: any valid spelling of the location passes, and
  # it proves the request really arrives. A plain GET (no upgrade) to the
  # stream vhost on this host (127.0.0.1 is let through the Cloudflare-only
  # rule): the relay answers 426 "WebSocket upgrade required"; nginx without
  # the route, 404. The relay's own 404 (pass-through off) carries
  # X-Gocast-Relay: the route is fine then, and the check below reports the
  # pass-through. https first (certbot hosts), then http.
  route_code=000 route_relay=0
  route_answered() { # sets route_code, route_relay
    local scheme port route_hdrs
    for scheme in https http; do
      port=443; [[ $scheme == http ]] && port=80
      route_hdrs="$(curl -sk -o /dev/null -D - --max-time 5 \
        --resolve "${STREAM_HOST}:${port}:127.0.0.1" "${scheme}://${STREAM_HOST}/relay/broadcast/deploy-route-check" || true)"
      route_code="$(sed -n '1s/^HTTP\/[0-9.]* \([0-9]*\).*/\1/p' <<<"$route_hdrs")"
      route_code="${route_code:-000}"
      grep -qi '^x-gocast-relay:' <<<"$route_hdrs" && route_relay=1 || route_relay=0
      [[ "$route_code" == 426 || "$route_code" == 404 ]] && return 0
    done
    return 1
  }
  if [[ -z "${STREAM_HOST:-}" ]]; then
    route_code=skip # no domains.env value: nothing to ask
  else
    relay_until 10 route_answered || true
  fi
  if [[ "$route_code" == 404 && $route_relay -eq 1 ]]; then
    : # the relay's own 404: routed fine, its pass-through is off (reported below)
  elif [[ "$route_code" == 404 ]]; then
    MANUAL_STEPS+=("LIQUIDSOAP_INGEST_URL sends Pro studios to /relay/broadcast/ but the live nginx does not route it
      (https://${STREAM_HOST}/relay/broadcast/... answers 404), so every Pro go-live fails. In the stream vhost,
      change \`location = /relay {\` to the regex in infra/native/nginx/gocast-stream.conf and replace its
      \`proxy_next_upstream\` line with \`proxy_next_upstream error timeout http_503;\` (nginx -t && systemctl reload nginx), or point the URL back at /broadcast/{slug} and run php artisan config:cache.")
  elif [[ "$route_code" != 426 && "$route_code" != skip ]]; then
    MANUAL_STEPS+=("Could not check that nginx routes /relay/broadcast/ to the relay: https://${STREAM_HOST}/relay/broadcast/...
      on this host answered ${route_code} (426 from the relay expected). Check by hand:
      curl -sk --resolve ${STREAM_HOST}:443:127.0.0.1 https://${STREAM_HOST}/relay/broadcast/x")
  fi
  # A copy serves it only if its pass-through is on (/healthz "harbor": the
  # router address, "" when RELAY_HARBOR is empty) and the station router
  # answers there: the pass-through off, or pointed at the wrong port, fails
  # every Pro go-live with 404 or 502 while the relay itself looks healthy.
  # Either copy will do, and give them time: right after the relay step a
  # copy can be mid-restart onto the new build. Pointing the URL back is
  # NOT the advice here: that brings the 100-minute Cloudflare cuts back.
  relay_serves=0
  relay_why="no relay copy answers /healthz"
  relay_serves_now() { # sets relay_serves, relay_why
    local p h harbor
    for p in "${RELAY_PORTS[@]}"; do
      h="$(relay_health "$p")"
      [[ -z "$h" ]] && continue
      harbor="$(relay_string "$h" harbor)"
      if [[ -z "$harbor" ]]; then
        relay_why="gocast-relay@${p} has the pass-through off (RELAY_HARBOR is empty, or the build predates this check)"
        continue
      fi
      if [[ "$(curl -fsS --max-time 2 "http://${harbor}/healthz" 2>/dev/null || true)" == ok* ]]; then
        relay_serves=1
        return 0
      fi
      relay_why="gocast-relay@${p} passes Pro studios to ${harbor}, where no station router answers /healthz (wrong RELAY_HARBOR port, or the router is down)"
    done
    return 1
  }
  relay_until 20 relay_serves_now || true
  if [[ $relay_serves -eq 0 ]]; then
    MANUAL_STEPS+=("LIQUIDSOAP_INGEST_URL sends Pro studios to /relay/broadcast/ but no relay copy can serve it:
      ${relay_why}. Check: curl -s 127.0.0.1:1${RELAY_PORTS[0]}/healthz; RELAY_HARBOR in
      /etc/systemd/system/gocast-relay@.service; journalctl -u gocast-relay@${RELAY_PORTS[0]} -n 50")
    echo "  ✗ Pro studios are sent to the relay ($INGEST_URL), which cannot serve them: see below"
  elif [[ "$route_code" == 404 ]]; then
    echo "  ✗ Pro studios are sent to /relay/broadcast/, which nginx does not route: see below"
  else
    echo "  · Pro studios go through the relay ($INGEST_URL)"
  fi
else
  echo "  · Pro studios go straight to the station router (${INGEST_URL:-unset})"
fi

echo "==> Reconciling containers against the station table"
# Removes containers with no station row, removes containers for stopped or
# soft-deleted stations, starts containers for stations that should be on air
# but are not, and recreates stations whose container predates this deploy's
# .liq/image/flags — only those nobody is broadcasting into; the rest follow
# when their show ends. Also runs every minute from gocast-scheduler.
artisan stations:reconcile || true

ROLLBACK_HINT="${LAST_GOOD_REF:-$PREVIOUS_REF}"
mkdir -p "$(dirname "$DEPLOYED_REF_FILE")"
echo "$NEW_REF" > "$DEPLOYED_REF_FILE"
echo "$DOMAINS_SHA" > "$DEPLOYED_ENV_FILE"

echo ""
echo "✓ Deployed $(git rev-parse --short HEAD)"
echo "  Previous: ${ROLLBACK_HINT:0:8}  (roll back: git reset --hard $ROLLBACK_HINT && FULL_DEPLOY=1 bash infra/native/deploy-native.sh)"
[[ -n "$DB_DUMP" ]] && echo "  Pre-migration dump: $DB_DUMP"
echo "  Logs: journalctl -u gocast-queue -u gocast-realtime -u gocast-analysis -u gocast-scheduler -u gocast-client -f"
if [[ ${#MANUAL_STEPS[@]} -gt 0 ]]; then
  echo ""
  echo "  Manual steps still owed:"
  for step in "${MANUAL_STEPS[@]}"; do echo "  !! $step"; done
fi
