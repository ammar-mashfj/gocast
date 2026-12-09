import Link from "next/link"
import { ZoomableImage } from "@/components/content/ZoomableImage"
import type { HelpTranslation } from "../articles"

export const meta = {
  title: "Las listas y la rotación",
  description:
    "Crear listas con tu biblioteca, el modo aleatorio, la lista predeterminada y qué suena cuando no hay nada programado.",
} satisfies Omit<HelpTranslation, "Body">

export default function Body() {
  return (
    <>
      <p>
        Una lista es un conjunto de pistas de tu biblioteca con un nombre. Tu
        emisora puede tener todas las que quieras, y son a lo que apunta la{" "}
        <Link href="/es/help/schedule-playlists-by-time">programación</Link>.
      </p>

      <ZoomableImage
        src="/help/music-library.webp"
        alt="La página Playlists: Main rotation, Morning Soul, Lofi Afternoon, Night Ambient y Weekend Mix a la izquierda, cada una con su número de pistas y su duración; a la derecha, la lista abierta, Main rotation, que suena cuando no hay nada programado."
        width={2552}
        height={1628}
       
      />

      <h2>Las reglas que conviene saber</h2>
      <ul>
        <li>
          <strong>Una pista puede estar en tantas listas como quieras.</strong>{" "}Se
          guarda una sola vez y cuenta una sola vez en tus 3 GB. Poner la misma
          canción en Breakfast y en Weekend Brunch no te cuesta nada.
        </li>
        <li>
          <strong>Cada lista recuerda por dónde iba.</strong>{" "}Si una se queda a
          medias, la próxima vez que le toque sigue desde ahí, en lugar de
          empezar desde arriba y ponerte las mismas cuatro canciones para
          siempre.
        </li>
        <li>
          <strong>El modo aleatorio va por lista.</strong>{" "}Actívalo y esa lista
          se baraja de nuevo cada vez que se acaba: cada pista suena una vez
          antes de que ninguna suene dos, así que es un aleatorio de verdad y no
          una tirada de dados que puede repetir la misma canción dos veces en
          diez minutos. Las listas en orden suenan tal y como las arrastraste.
        </li>
        <li>
          <strong>Una lista es la predeterminada.</strong>{" "}Suena siempre que
          no hay nada programado, es donde van las subidas salvo que digas otra
          cosa y no se puede borrar. Su etiqueta dice{" "}
          <strong>Plays when nothing’s scheduled</strong>. Para pasarle el
          papel a otra lista, ábrela y pulsa <strong>Make default</strong>.
        </li>
      </ul>

      <h2>La lista predeterminada es la red de seguridad</h2>
      <p>
        Esto es lo que hay que tener claro. Sea como sea tu programación, cada
        hueco cae en la lista predeterminada, así que nunca hay un momento en
        que tu emisora no tenga nada que hacer. Si nunca llegas a crear una
        programación, la lista predeterminada suena sin parar, día y noche, y
        eso ya es una emisora perfectamente buena.
      </p>

      <h2>No tienen por qué ser música</h2>
      <p>
        Una lista contiene archivos de audio. Boletines de noticias grabados,
        episodios de pódcast, un programa sindicado, un audiolibro: todo
        funciona igual. Ponlo en su propia lista y dale a esa lista una franja.
      </p>
      <p>
        La tarjeta <strong>Right now</strong>{" "}de arriba de la página{" "}
        <strong>Schedule</strong>{" "}te dice qué lista tiene preparada AutoDJ en
        este momento, hasta cuándo y qué viene después.
      </p>
    </>
  )
}
