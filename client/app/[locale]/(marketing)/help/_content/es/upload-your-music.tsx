import Link from "next/link"
import { ZoomableImage } from "@/components/content/ZoomableImage"
import type { HelpTranslation } from "../articles"

export const meta = {
  title: "Sube tu música",
  description:
    "Formatos de archivo, límites de tamaño, cuánto cabe en 3 GB, dónde acaba lo que subes, y las cuñas.",
} satisfies Omit<HelpTranslation, "Body">

export default function Body() {
  return (
    <>
      <p>
        AutoDJ suena desde una biblioteca que subes una vez. Todo esto se hace
        en <strong>AutoDJ</strong>{" "}›{" "}<strong>Library</strong>{" "}en tu panel.
      </p>

      <h2>Qué puedes subir</h2>
      <ul>
        <li>
          <strong>Formatos:</strong>{" "}MP3, M4A, AAC, FLAC, OGG y WAV.
        </li>
        <li>
          <strong>Hasta 300 MB por archivo.</strong>{" "}De sobra para una sesión
          larga de DJ: una hora a 320 kbps son unos 144 MB.
        </li>
        <li>
          <strong>Hasta 30 archivos a la vez.</strong>{" "}Si tienes más, súbelos
          por tandas.
        </li>
        <li>
          <strong>3 GB por emisora en total</strong>, compartidos entre tu
          música y tus cuñas. Son unas 30 a 35 horas de audio, más o menos 500
          canciones.
        </li>
      </ul>
      <p>
        Piénsatelo antes de usar FLAC y WAV. No suenan mejor una vez codificado
        el stream, y se comen tus 3 GB varias veces más rápido que el MP3.
      </p>

      <ZoomableImage
        src="/help/music-library.webp"
        alt="La página Playlists: Main rotation, Morning Soul, Lofi Afternoon, Night Ambient y Weekend Mix a la izquierda; a la derecha, las canciones de Main rotation, cada una con su título, artista, cuándo se añadió y su duración."
        width={2552}
        height={1628}
      />

      <h2>Las etiquetas importan</h2>
      <p>
        El artista y el título se leen de las etiquetas del propio archivo, y es
        lo que los oyentes ven como “qué suena” en tu página del reproductor.
        Una biblioteca llena de <code>track04.mp3</code>{" "}es una emisora que no
        puede decir qué está poniendo. Lo más fácil es arreglar las etiquetas
        antes de subir; para lo que se cuele, la página Library marca las
        canciones sin artista y ofrece <strong>Fix tags</strong>.
      </p>

      <h2>Dónde acaba lo que subes</h2>
      <p>
        Por defecto, entra en la lista predeterminada de tu emisora, así que lo
        sencillo sigue siendo sencillo: lo subes y suena. Si lo subes desde
        dentro de una lista concreta, va a esa lista. Consulta{" "}
        <Link href="/es/help/playlists-and-the-rotation">
          las listas y la rotación
        </Link>
        .
      </p>

      <h2>Cuñas</h2>
      <p>
        Los identificadores de la emisora, las cortinillas y las ráfagas se
        suben como cuñas, no como música, en la página <strong>Jingles</strong>{" "}
        dentro de AutoDJ. No forman parte de ninguna lista ni tienen orden:
        entran entre canciones, elegidas al azar, con la frecuencia que
        marques: cada pocas canciones, cada tantos minutos o a minutos fijos de
        cada hora.
      </p>
      <p>
        Las cuñas suenan entre canciones, una por pausa. Para una hora fija,
        AutoDJ elige canciones que terminen a tiempo y, si ninguna lo hace, la
        canción que suena se funde para que la cuña empiece en punto. Sube
        media docena y tu emisora se identificará todo el día sin que tengas que
        organizar nada. Salen de los mismos 3 GB.
      </p>

      <h2>Sobre las licencias</h2>
      <p>
        Subir música que no es tuya no te da licencia para emitirla. Si pones
        discos comerciales, las entidades de gestión de derechos de tu país
        quieren cobrar, y eso es entre ellas y tú: GoCast no incluye licencias.
        Los contenidos hablados, tu propia obra y la música libre de derechos o
        Creative Commons con la licencia adecuada no tienen ese problema. Hay{" "}
        <Link href="/es/blog/how-much-does-it-cost-to-run-an-internet-radio-station">
          un desglose honesto en el blog
        </Link>
        .
      </p>
    </>
  )
}
