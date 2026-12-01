import Link from "next/link"
import { ZoomableImage } from "@/components/content/ZoomableImage"
import type { HelpTranslation } from "../articles"

export const meta = {
  title: "Emite desde BUTT, Mixxx o RadioDJ",
  description:
    "Conectar un programa de emisión de escritorio a tu emisora con el protocolo de fuente Icecast 2.",
} satisfies Omit<HelpTranslation, "Body">

export default function Body() {
  return (
    <>
      <p>
        Tu emisora habla el <strong>protocolo de fuente Icecast 2</strong>, así
        que cualquier programa que pueda emitir a un servidor Icecast puede
        emitir a ella: BUTT, Mixxx, RadioDJ, Audio Hijack, SAM, ffmpeg y la
        mayoría de programas parecidos.
      </p>
      <p>
        Es lo que te interesa si ya tienes un montaje (una mesa de sonido, una
        cadena de procesado, una biblioteca en RadioDJ) y tu programa no vive en
        el estudio del navegador.
      </p>

      <h2>Tus datos de conexión</h2>
      <p>
        En la página <strong>Go live</strong>, elige{" "}
        <strong>Use DJ software instead</strong>{" "}(una función de Pro). Ahí
        aparecen los datos de abajo, cada uno con su botón Copy; te avisa si la
        emisora está apagada y muestra <strong>Connected</strong>{" "}en cuanto
        tu programa está al aire.
      </p>
      <ul>
        <li><strong>Server</strong>: el nombre del servidor (hostname)</li>
        <li><strong>Port</strong></li>
        <li><strong>Mount</strong>: algunos programas lo llaman mountpoint o path</li>
        <li><strong>Username</strong>: siempre <code>source</code></li>
        <li>
          <strong>Password</strong>: tu clave de emisión (stream key). Algunos
          programas la llaman source password o login.
        </li>
      </ul>
      <p>
        Cópialos desde ahí en lugar de escribirlos, y consulta{" "}
        <Link href="#where-these-go">dónde va cada dato</Link>{" "}más abajo para
        ver el sitio exacto en BUTT, Mixxx y ffmpeg.
      </p>

      <ZoomableImage
        src="/help/encoder-connection.webp"
        alt="El cuadro Use your own DJ software: Server, Port, Mount, Username y una Password oculta, cada uno con un botón Copy, y Show junto a la contraseña."
        width={1200}
        height={952}
      />

      {/* scroll-mt: arriving from the dashboard's link, the heading clears the sticky header. */}
      <h2 id="where-these-go" className="scroll-mt-28">Dónde va cada dato en BUTT, Mixxx y ffmpeg</h2>
      <p>
        Cada programa llama a los datos de forma un poco distinta. Tus datos
        están en la página Go live, en <strong>Use DJ software instead</strong>;
        los nombres de abajo indican dónde pegarlos.
      </p>

      <h3>BUTT</h3>
      <ol>
        <li>Abre <strong>Settings → Main → Server → Add</strong>.</li>
        <li>Pon el tipo en <strong>Icecast</strong>.</li>
        <li><strong>Address</strong>: tu Server. <strong>Port</strong>: tu Port.</li>
        <li>
          <strong>Mountpoint</strong>: tu Mount, exactamente como aparece
          (<code>/my-station</code>). Funciona con barra o sin ella: BUTT la
          añade si falta.
        </li>
        <li><strong>User</strong>: <code>source</code>. <strong>Password</strong>: tu clave de emisión.</li>
      </ol>

      <h3>Mixxx</h3>
      <ol>
        <li>Abre <strong>Preferences → Live Broadcasting → Server connection</strong>.</li>
        <li>Pon el tipo en <strong>Icecast 2</strong>.</li>
        <li>
          <strong>Host</strong>: tu Server, solo el nombre, sin{" "}
          <code>http://</code>{" "}delante. <strong>Port</strong>: tu Port.
        </li>
        <li><strong>Mount</strong>: tu Mount, con la barra.</li>
        <li><strong>Login</strong>: <code>source</code>. <strong>Password</strong>: tu clave de emisión.</li>
        <li>Después activa <strong>Options → Enable Live Broadcasting</strong> para conectar.</li>
      </ol>

      <h3>ffmpeg</h3>
      <p>
        Pega esto en una terminal, cambiando <code>SERVER</code>,{" "}
        <code>PORT</code>, <code>MOUNT</code>{" "}(con la barra) y{" "}
        <code>KEY</code>{" "}por tus datos:
      </p>
      <pre>
        <code>{`ffmpeg -re -i input.mp3 -c:a libmp3lame -b:a 128k -content_type audio/mpeg \\
  -f mp3 icecast://source:KEY@SERVER:PORT/MOUNT`}</code>
      </pre>

      <h2>Pon el tipo en Icecast 2</h2>
      <p>
        No Shoutcast. Son protocolos distintos, y un cliente Shoutcast fallará
        contra tu emisora con un error que parece de contraseña incorrecta. Es
        el error más habitual al empezar.
      </p>
      <p>
        Y tampoco OBS: OBS envía RTMP, que es para emitir vídeo. No puede
        publicar en una emisora de radio.
      </p>

      <h2>Enciende la emisora antes</h2>
      <p>
        A diferencia del estudio del navegador, conectar un codificador no
        enciende tu emisora. Pulsa Start AutoDJ en el panel y luego conecta; tu
        codificador toma el relevo de AutoDJ en cuanto se conecta. Un
        codificador que apunta a una emisora fuera del aire no tiene a qué
        conectarse.
      </p>
      <p>
        Y no dejes mucho tiempo entre una cosa y otra. Una emisora al aire sin
        nada conectado y sin nada sonando se apaga sola a los diez minutos, y el
        síntoma es un codificador que se conecta bien a una emisora que acaba
        de desaparecer.
      </p>

      <h2>Una fuente cada vez</h2>
      <p>
        Una emisora acepta una sola fuente de emisión. Mientras tu codificador
        está conectado, el estudio del navegador no puede tomar el relevo: el
        panel te dirá que la emisora está en vivo desde tu codificador, y
        nombrará el programa cuando pueda, en lugar de ofrecerte un estudio que
        no funcionaría.
      </p>
      <p>
        Para cambiar, desconecta primero el codificador. Y si sales del aire
        desde el panel con un codificador conectado, se te pide que confirmes,
        porque eso corta un programa que se está emitiendo desde otra
        aplicación.
      </p>

      <h2>Mantén tu clave en privado</h2>
      <p>
        La conexión no está cifrada: tu programa envía la clave de emisión en
        texto plano. Trátala como una contraseña en una red compartida y, si
        alguna vez la pegas en algún sitio público, crea una nueva en los
        ajustes de tu emisora, en{" "}
        <strong>Use your own DJ software → New key</strong>. Un programa que ya
        está al aire sigue funcionando; la clave nueva se aplica la próxima vez
        que tu programa se conecte.
      </p>

      <h2>Si no conecta</h2>
      <p>
        Consulta{" "}
        <Link href="/es/help/my-encoder-wont-connect">
          mi codificador no se conecta
        </Link>
        : cinco causas explican casi todos los casos, y una de ellas es un{" "}
        <code>http://</code>{" "}que no debería estar ahí.
      </p>
    </>
  )
}
