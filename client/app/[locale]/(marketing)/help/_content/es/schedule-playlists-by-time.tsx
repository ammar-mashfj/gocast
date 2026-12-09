import Link from "next/link"
import { ZoomableImage } from "@/components/content/ZoomableImage"
import type { HelpTranslation } from "../articles"

export const meta = {
  title: "Programa tus listas por día y hora",
  description:
    "Dar a una lista una franja en la semana, franjas que pasan de medianoche y con qué precisión empieza una franja.",
} satisfies Omit<HelpTranslation, "Body">

export default function Body() {
  return (
    <>
      <p>
        Una programación es una lista de franjas. Una franja es una{" "}
        <Link href="/es/help/playlists-and-the-rotation">lista</Link>, unos
        días, una hora de inicio y una hora de fin, más un nombre opcional,
        porque “Drive time” se lee mejor que 16:00.
      </p>
      <p>
        Está en <strong>AutoDJ</strong>{" "}›{" "}<strong>Schedule</strong>{" "}en tu panel,
        dibujada como una semana que editas directamente: una fila por día, de
        medianoche a medianoche.
      </p>

      <ZoomableImage
        src="/help/schedule-on-now.webp"
        alt="La tarjeta Right now arriba de la página Schedule: lo que AutoDJ tiene preparado en este momento; aquí, la predeterminada, Main rotation, con Lofi Afternoon empezando a las 12:00."
        width={2480}
        height={214}
       
      />

      <h2>Cómo crear una</h2>
      <ol>
        <li>Crea primero las listas: las franjas apuntan a ellas.</li>
        <li>
          Haz clic en una hora vacía para añadir una franja de una hora, o
          arrastra a lo largo de un día para dibujar una más larga. Se abre un
          cuadro donde le pones nombre y eliges su lista, sus horas y sus días.
        </li>
        <li>
          Arrastra el borde izquierdo o derecho de una franja para que empiece
          o acabe antes o después.
          Arrastrar cambia solo ese día, así que las mañanas entre semana pueden
          ir de 06:00 a 12:00 y las del fin de semana de 08:00 a 11:00.
        </li>
        <li>
          Los huecos son donde no hay nada programado, y los rellena tu lista
          predeterminada. Pulsa <strong>Save</strong>{" "}cuando termines.
        </li>
      </ol>

      <ZoomableImage
        src="/help/schedule-slots.webp"
        alt="El cuadro de la franja: el nombre Breakfast, Morning Soul elegida para sonar, de 06:00 a 10:00, y de lunes a viernes marcados."
        width={1000}
        height={1782}
      />

      <h2>Franjas que pasan de medianoche</h2>
      <p>
        Pon una hora de fin anterior a la de inicio y la franja sigue al día
        siguiente. Marca el día en que <em>empieza</em>: una franja del viernes
        de 23:00 a 02:00 es del viernes, aunque casi toda ocurra el sábado.
        Aparecerá dos veces en la vista semanal (en el borde derecho del
        viernes y en el borde izquierdo del sábado), pero solo la escribes una
        vez.
      </p>

      <ZoomableImage
        src="/help/schedule-week.webp"
        alt="La semana, de lunes a domingo y de medianoche a medianoche: Breakfast cada mañana entre semana, Lunch a mediodía, Drive time cada tarde entre semana, After hours empezando en el borde derecho del viernes y siguiendo en el borde izquierdo del sábado, donde pasa de medianoche, y Saturday Night y Sunday Ambient el fin de semana."
        width={2480}
        height={1290}
       
      />

      <h2>Con qué precisión empieza una franja</h2>
      <p>
        Eso lo decides tú, franja a franja. Normalmente una franja entra en el
        siguiente cambio de pista en lugar de cortar una canción por la mitad,
        así que una franja puesta a las 18:00 puede empezar en realidad un par
        de minutos después. En la mayoría de las emisoras no se nota.
      </p>
      <p>
        Para una franja que tiene que empezar en punto, activa{" "}
        <strong>Start exactly on time</strong>{" "}en su cuadro. Cuando se acerca
        la hora de inicio, AutoDJ elige de una lista aleatoria una canción que
        termine a tiempo. Si no hay ninguna, funde la canción que está sonando
        justo a la hora de inicio. Si solo faltan unos segundos, empieza la
        franja hasta 20 segundos antes, en lugar de poner un trozo de canción.
        Una lista que suena en orden nunca se baraja para encajar: su canción
        se funde.
      </p>
      <p>
        AutoDJ solo puede planificar con canciones cuya duración ha medido, y
        lo hace un momento después de cada subida.
      </p>

      <h2>Salir en vivo encima de una franja</h2>
      <p>
        Entras al momento, como siempre, incluso encima de una franja puesta
        para empezar en punto. Cuando terminas, AutoDJ pone la canción que
        tenía preparada y sigue con la lista que toque{" "}
        <em>en ese momento</em>, que no tiene por qué ser la que sonaba cuando
        empezaste. Si sales del aire a las 18:05, devuelves la emisora a las
        noticias, no a Drive time.
      </p>

      <h2>Zona horaria</h2>
      <p>
        Las franjas usan la zona horaria de tu emisora, que aparece arriba de
        la página Schedule. Pulsa <strong>Change</strong>{" "}a su lado para
        elegir otra. Configúrala antes de crear la programación: si la cambias
        después, se mueven todas las franjas a la vez.
      </p>

      <h2>Tus programas en vivo</h2>
      <p>
        Las franjas son lo que suena en tu emisora cuando no estás en vivo, y
        los oyentes nunca las ven. No hace falta añadir tus programas en vivo
        a la programación: salir en vivo se impone a cualquier franja.
      </p>
      <p>
        Hay una{" "}
        <Link href="/es/blog/how-to-schedule-playlists-on-your-radio-station">
          guía más larga en el blog
        </Link>{" "}
        con capturas de una semana completa, si quieres ver una ya montada.
      </p>
    </>
  )
}
