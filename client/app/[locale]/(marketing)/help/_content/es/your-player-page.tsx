import { ZoomableImage } from "@/components/content/ZoomableImage"
import type { HelpTranslation } from "../articles"

export const meta = {
  title: "Tu página del reproductor",
  description:
    "La página a la que llegan tus oyentes, qué muestra cuando estás fuera del aire, cómo ocultar tu número de oyentes y el enlace que compartes.",
} satisfies Omit<HelpTranslation, "Body">

export default function Body() {
  return (
    <>
      <p>
        Cada emisora tiene una página pública en{" "}
        <code>gocast.fm/station/your-station</code>. Es la única dirección que
        necesitan tus oyentes, funciona en el móvil y nadie necesita una cuenta
        para usarla. Sigue ahí tanto si estás al aire como si no.
      </p>

      <h2>Qué hay en ella</h2>
      <ul>
        <li>
          <strong>El reproductor.</strong>{" "}Pulsas play y ya estás escuchando.
          Cuando estás emitiendo, también muestra lo que suena en ese momento.
        </li>
        <li>
          <strong>Tu imagen, tu nombre y tu descripción.</strong>{" "}El motivo
          para rellenarlos: aquí es donde un desconocido decide si se queda.
        </li>
        <li>
          <strong>Botones para compartir y tus propios enlaces</strong>{" "}(las
          redes sociales que hayas añadido en los ajustes).
        </li>
      </ul>

      <ZoomableImage
        src="/help/player-page.webp"
        alt="La página del reproductor de una emisora: la imagen grande, el nombre y la descripción de la emisora, los botones Follow y Share, enlaces a redes sociales y una barra de reproducción abajo que muestra lo que suena."
        width={3360}
        height={2010}
      />

      <h2>Cuando estás fuera del aire</h2>
      <p>
        La página muestra una etiqueta <strong>Off air</strong>{" "}y, en lugar
        del botón de play, un único campo: un email para recibir un aviso la
        próxima vez que salgas en vivo. Es lo único útil que alguien puede hacer
        en una emisora que no está emitiendo, así que es lo único que se ofrece.
      </p>
      <p>
        Esto importa más de lo que parece. La mayoría de la gente que te
        encuentre lo hará mientras estás fuera del aire. Sin ese campo se van y
        no vuelven; con él, tu próxima emisión tiene un público esperando.
      </p>

      <ZoomableImage
        src="/help/player-now-playing.webp"
        alt="La barra de reproducción al pie de la página de una emisora: un botón de play, la etiqueta Now playing con el número de oyentes en directo, y el título y el artista de lo que suena."
        width={2352}
        height={196}
      />

      <h2 id="hide-listener-count">Ocultar tu número de oyentes</h2>
      <p>
        Mientras estás al aire, el reproductor muestra cuánta gente está
        escuchando junto a <strong>Now playing</strong>. Si prefieres guardarte
        ese número, puedes ocultarlo:
      </p>
      <ol>
        <li>
          Abre <strong>Station settings</strong>{" "}en la barra lateral.
        </li>
        <li>
          En <strong>Where listeners find you</strong>, desactiva{" "}
          <strong>Show listener count</strong>. Se guarda al instante.
        </li>
      </ol>
      <p>
        Tu página del reproductor pasa a mostrar solo <strong>Now
        playing</strong>, y el reproductor que insertes en tu propia web también
        deja de mostrar el número. Tú lo sigues viendo en todo tu panel: el
        estudio, tu Overview y la página Audience. Vuelve a activar el
        interruptor para mostrarlo otra vez.
      </p>
    </>
  )
}
