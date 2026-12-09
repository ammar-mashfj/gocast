import Link from "next/link"
import { ZoomableImage } from "@/components/content/ZoomableImage"
import type { ArticleTranslation } from "../articles"

export const meta = {
  title: "Cómo programar listas en tu radio por internet",
  description:
    "Tu emisora ya puede sonar distinta según el momento de la semana: bloques de música, un boletín de noticias a las seis, la reposición de un pódcast el miércoles. Listas, franjas semanales y cómo se comporta exactamente el cambio, con capturas reales.",
  metaDescription:
    "Bloques de música, un boletín a las seis, un pódcast el miércoles: cómo programar listas por horas en tu emisora y cómo se comporta el cambio.",
  readingTime: "~7 minutos",
  faqs: [
    {
      question: "¿Puedo programar un boletín de noticias o un pódcast en vez de música?",
      answer:
        "Sí. Una lista contiene archivos de audio, no necesariamente canciones, así que boletines grabados, episodios de pódcast, un programa sindicado o un espacio en otro idioma funcionan igual: ponlos en su propia lista y dales una franja. Una emisora puede poner música casi todo el día, cortar para un boletín de quince minutos a las seis y volver a la música sin que nadie toque nada.",
    },
    {
      question: "¿Puedo poner música distinta a distintas horas del día?",
      answer:
        "Sí. Crea una lista para cada ambiente y dale una franja: los días que suena y las horas que cubre. Fuera de cualquier franja suena tu lista predeterminada, así que la emisora nunca se queda sin nada que hacer.",
    },
    {
      question: "¿Una lista programada empieza exactamente a su hora?",
      answer:
        "Tú decides, franja a franja. Normalmente una franja entra al terminar la canción en curso en lugar de cortarla por la mitad, así que puede empezar un par de minutos después de la hora que escribiste. Activa “Start exactly on time” y empieza en punto: AutoDJ elige una canción que termine a tiempo o funde la que esté sonando.",
    },
    {
      question: "¿Qué pasa si salgo en vivo durante una franja programada?",
      answer:
        "Entras al instante, como siempre. Cuando terminas, AutoDJ vuelve con la lista que toque a esa hora, que no tiene por qué ser la que sonaba cuando empezaste.",
    },
    {
      question: "¿Una franja programada puede pasar de medianoche?",
      answer:
        "Sí. Pon una hora de fin anterior a la de inicio y continúa al día siguiente. Marca el día en que empieza: una franja del viernes de 23:00 a 02:00 es del viernes, aunque casi toda transcurra el sábado.",
    },
    {
      question: "¿Una misma canción puede estar en varias listas?",
      answer:
        "Sí, y solo ocupa espacio una vez. Tus 3 GB se cuentan por archivo, no por cada aparición en una lista.",
    },
  ],
} satisfies Omit<ArticleTranslation, "Body">

/**
 * Spanish twin of the AutoDJ playlists + weekly slots launch post. The
 * screenshots are the English dashboard (the app is English), so their alt
 * text keeps the on-screen names.
 */
export default function Body() {
  return (
    <>
      <p>
        Hasta ahora tu emisora tenía una sola rotación. Todo lo que subías
        estaba en una única lista, sonaba en el orden en que lo arrastrabas y
        volvía a empezar desde arriba: lo mismo a las siete de la mañana que a
        medianoche un sábado.
      </p>
      <p>
        Eso ha cambiado. Ahora puedes crear tantas listas como quieras a partir
        de tu biblioteca y decir cuál suena qué días y entre qué horas. Las
        mañanas son tranquilas, la tarde tiene ritmo, las noticias salen a las
        seis, el pódcast de la semana pasada se repite el miércoles por la
        tarde y el viernes por la noche suena algo completamente distinto, sin
        que tengas que estar despierto para nada de ello.
      </p>

      <h2>Cómo es una programación</h2>
      <p>
        Una programación es un conjunto de franjas. Cada franja es una lista,
        unos días y una hora de inicio y de fin, más un nombre opcional, porque
        &ldquo;Drive time&rdquo; se lee más rápido que 16:00.
      </p>
      <ZoomableImage
        src="/blog/schedule/slots.webp"
        alt="Una franja abierta: se llama News at Six, pone la lista News Bulletin de 18:00 a 18:30, de lunes a viernes, y está configurada para empezar exactamente a su hora."
        width={1000}
        height={2014}

      />
      <p>
        La página Schedule dibuja la semana entera, así que
        ves su forma en lugar de tener que leerla. Los huecos son los momentos
        sin nada programado, y los rellena tu lista predeterminada.
      </p>
      <ZoomableImage
        src="/blog/schedule/week.webp"
        alt="La semana de medianoche a medianoche: Breakfast cada mañana entre semana, Drive time y un bloque corto de News at Six cada tarde entre semana, un Podcast replay el miércoles, After hours el viernes y el sábado por la noche pasando de medianoche, y Weekend brunch el sábado y el domingo."
        width={2480}
        height={1290}

      />
      <p>
        Fíjate en las noches del viernes y el sábado en esa imagen. Una franja
        de 23:00 a 02:00 cruza la medianoche, así que aparece dos veces: en el
        borde derecho del día en que empieza y otra vez en el borde izquierdo
        de la mañana siguiente. Tú la escribes una sola vez.
      </p>

      <h2>Primero, las listas</h2>
      <p>
        Las franjas apuntan a listas, así que las listas son el punto de
        partida. La página Playlists tiene una columna
        lateral con todas las listas que has creado, cuántas pistas tiene cada
        una y cuánto dura.
      </p>
      <ZoomableImage
        src="/blog/schedule/library.webp"
        alt="La página Playlists con una columna a la izquierda que muestra Main rotation, Morning Coffee, Afternoon Drive, News Bulletin, Podcasts, Late Night y Weekends, y a la derecha las pistas de la lista seleccionada."
        width={2552}
        height={1592}

      />
      <p>
        Algunas cosas que conviene saber sobre cómo se comportan:
      </p>
      <ul>
        <li>
          <strong>Una pista puede estar en tantas listas como quieras.</strong>{" "}
          Se guarda una vez y cuenta una sola vez para tus 3&nbsp;GB. Poner la
          misma canción en Breakfast y en Weekend brunch no te cuesta nada.
        </li>
        <li>
          <strong>Cada lista recuerda dónde se quedó.</strong> Si dejas una a
          medias y vuelves a ella mañana, continúa donde se paró en lugar de
          empezar desde arriba cada vez que llega su franja.
        </li>
        <li>
          <strong>El modo aleatorio va por lista.</strong> Actívalo y esa lista
          se baraja de nuevo cada vez que se acaba: todas las pistas suenan una
          vez antes de que ninguna se repita. Las listas en orden suenan
          exactamente como las arrastraste.
        </li>
        <li>
          <strong>Una lista es la predeterminada.</strong> Es la que suena
          cuando ninguna franja cubre el momento actual, es donde van las
          subidas si no indicas otra cosa, y no se puede borrar. Puedes pasar
          la etiqueta a otra lista cuando quieras.
        </li>
      </ul>

      <h2>No tiene por qué ser música</h2>
      <p>
        Nada obliga a que una lista contenga canciones. Contiene archivos de
        audio, y la programación decide cuándo suenan, que es todo lo que
        necesita una emisora hablada.
      </p>
      <ul>
        <li>
          <strong>Un boletín de noticias a hora fija.</strong> Pon tus boletines
          grabados en su propia lista y dale una franja corta: de seis a seis y
          media, entre semana. La franja de la tarde termina justo donde empiezan
          las noticias, porque las franjas pueden tocarse.
        </li>
        <li>
          <strong>La reposición de un pódcast.</strong> Pon los últimos
          episodios en una lista y dale una hora el miércoles por la tarde.
          Quien se lo perdió en directo lo escucha en antena, y los episodios
          continúan la semana siguiente porque cada lista recuerda dónde se
          quedó.
        </li>
        <li>
          <strong>Un programa sindicado o pregrabado.</strong> Una sesión de un
          invitado, media hora patrocinada, un espacio en otro idioma los
          domingos por la mañana: todo tiene la misma forma, una lista, unos
          días y dos horas.
        </li>
      </ul>
      <p>
        La gracia está en mezclar las dos cosas. Una emisora puede poner música
        casi todo el día, cortar para las noticias y volver a la música sin que
        nadie toque nada.
      </p>

      <h2>Saber qué está sonando</h2>
      <p>
        La parte de arriba de la página de programación responde a la única
        pregunta que importa al abrirla: qué está sonando ahora mismo en mi
        emisora y qué viene después.
      </p>
      <ZoomableImage
        src="/blog/schedule/on-now.webp"
        alt="La tarjeta Right now: Main rotation, con Morning Coffee empezando a las 06:00."
        width={2480}
        height={214}

      />
      <p>
        Con la emisora encendida, la página Overview te dice
        en qué lista está AutoDJ, y la franja de estado de la parte superior de
        cada página del panel muestra la pista que está sonando, así que ves
        de un vistazo si la emisora está poniendo la lista que querías.
      </p>

      <h2>Cómo se produce el cambio de verdad</h2>
      <p>
        Esta es la parte en la que conviene ser preciso, porque es donde lo que
        la gente espera y lo que puede hacer una emisora de radio suelen
        separarse.
      </p>
      <p>
        <strong>Por defecto, las franjas cambian al terminar la pista en curso, nunca a mitad de canción.</strong>{" "}
        Si tu franja de la tarde empieza a las 16:00 y una canción de seis
        minutos empezó a las 15:58, la franja empieza cuando termina esa
        canción. En la práctica, una franja puede arrancar un par de minutos
        después de la hora que tiene escrita.
      </p>
      <p>
        <strong>O activa &ldquo;Start exactly on time&rdquo;.</strong>{" "}
        Así la franja empieza en punto. Cuando se acercan las 16:00, AutoDJ
        elige de una lista aleatoria una canción que termine a tiempo y, si
        ninguna encaja, funde la canción que esté sonando justo a las 16:00. Si
        solo quedan unos segundos, empieza la franja hasta 20 segundos antes en
        lugar de poner un fragmento.
      </p>
      <p>
        <strong>Salir en vivo sigue teniendo prioridad sobre todo.</strong> Una
        franja decide qué pone AutoDJ cuando lo que suena es AutoDJ. En cuanto
        coges el micrófono estás al aire, en mitad de una franja o no, y cuando
        terminas la programación retoma donde corresponda a esa hora.
      </p>
      <p>
        <strong>Las franjas no encienden ni apagan tu emisora.</strong> Un
        martes por la mañana vacío no significa silencio: significa tu lista
        predeterminada. El botón de encendido de la emisora sigue siendo algo
        aparte que controlas tú, como se explica en{" "}
        <Link href="/es/blog/keep-your-radio-station-on-air-24-7">
          el lanzamiento del 24/7
        </Link>
        .
      </p>
      <p>
        <strong>Los días son los días en que empieza una franja.</strong> Una
        franja del viernes de 22:00&ndash;02:00 es una franja del viernes,
        aunque casi toda transcurra el sábado. Marca el viernes, no el sábado.
      </p>
      <p>
        <strong>Las franjas pueden tocarse, pero no solaparse.</strong> Dos
        listas no pueden estar al aire a la vez, así que un solapamiento se
        marca en rojo y la programación no se guarda hasta que lo corrijas. Una
        franja que termina a las 10:00 y la siguiente que empieza a las 10:00
        no dan ningún problema.
      </p>

      <h2>Cómo configurar una</h2>
      <ol>
        <li>
          Abre <strong>AutoDJ</strong>{" "}›{" "}<strong>Playlists</strong>{" "}en
          la barra lateral y crea una lista desde la columna de la izquierda.{" "}
          <strong>Add from library</strong>{" "}
          añade pistas que ya has subido; también puedes soltar archivos nuevos
          directamente en ella.
        </li>
        <li>
          Abre <strong>AutoDJ</strong>{" "}›{" "}<strong>Schedule</strong>{" "}y
          comprueba la zona horaria en la parte de arriba de la página. Tus
          franjas se escriben con ese reloj; <strong>Change</strong>, a su
          lado, te permite elegir otra.
        </li>
        <li>
          Pulsa <strong>Add slot</strong>, elige la lista, toca los días en que
          suena y pon la hora de inicio y de fin. Ponle una etiqueta si te
          ayuda.
        </li>
        <li>
          <strong>Save.</strong> No se reinicia nada y no se cae ningún oyente:
          el cambio se aplica al terminar la pista en curso.
        </li>
      </ol>
      <p>
        Puedes llegar hasta cincuenta franjas, que es más semana de la que
        nadie necesita.
      </p>

      <h2>Lo que no es</h2>
      <p>
        Para ser claros sobre los límites: los ajustes de cuñas son para toda
        la emisora, no por franja, y todavía no hay programas puntuales con
        fecha. Están en la lista de pendientes, no en el producto.
      </p>

      <h2>Quién lo tiene</h2>
      <p>
        La programación forma parte de AutoDJ, así que viene con Pro, a $20 al
        mes. Lo contratas desde tu panel.
        Las emisoras Free conservan todo lo
        que tenían: emisión desde el navegador, pulsar para hablar, una cola de
        archivos, una página del reproductor para compartir y cien oyentes a la
        vez.
      </p>
      <p>
        Si empiezas de cero, la{" "}
        <Link href="/es/blog/how-to-start-an-internet-radio-station-2026">
          guía para empezar una emisora
        </Link>{" "}
        es el sitio por donde empezar, y{" "}
        <Link href="/es/blog/how-much-does-it-cost-to-run-an-internet-radio-station">
          lo que cuesta tener una
        </Link>{" "}
        repasa las facturas de las que nadie te habla hasta que te llegan.
      </p>

      <h2>Preguntas frecuentes</h2>

      <h3>¿Puedo programar un boletín de noticias o un pódcast en vez de música?</h3>
      <p>
        Sí. Una lista contiene archivos de audio, no necesariamente canciones,
        así que boletines grabados, episodios de pódcast, un programa sindicado
        o un espacio en otro idioma funcionan igual: ponlos en su propia lista
        y dales una franja. Una emisora puede poner música casi todo el día,
        cortar para un boletín de quince minutos a las seis y volver a la
        música sin que nadie toque nada.
      </p>

      <h3>¿Puedo poner música distinta a distintas horas del día?</h3>
      <p>
        Sí. Crea una lista para cada ambiente y dale una franja: los días que
        suena y las horas que cubre. Fuera de cualquier franja suena tu lista
        predeterminada, así que la emisora nunca se queda sin nada que hacer.
      </p>

      <h3>¿La programación empieza exactamente a su hora?</h3>
      <p>
        Tú decides, franja a franja. Normalmente una franja entra al terminar
        la pista en curso en lugar de cortar una canción por la mitad, así que
        puede empezar un par de minutos tarde. Activa{" "}
        <strong>Start exactly on time</strong>{" "}y empieza en punto: AutoDJ
        elige una canción que termine a tiempo o funde la que esté sonando.
      </p>

      <h3>¿Qué pasa si salgo en vivo durante una franja programada?</h3>
      <p>
        Entras al instante, como siempre. Cuando terminas, AutoDJ vuelve con la
        lista que toque a esa hora, que no tiene por qué ser la que sonaba
        cuando empezaste.
      </p>

      <h3>¿Una franja puede pasar de medianoche?</h3>
      <p>
        Sí. Pon una hora de fin anterior a la de inicio y continúa al día
        siguiente; el editor lo marca como &ldquo;next day&rdquo;. Marca el día
        en que <em>empieza</em>: una franja del viernes de 23:00&ndash;02:00 es
        del viernes.
      </p>

      <h3>¿Una misma pista puede estar en varias listas?</h3>
      <p>
        Sí, y solo ocupa espacio una vez. Tus 3&nbsp;GB se cuentan por archivo,
        no por cada aparición en una lista.
      </p>

      <h3>¿Qué suena cuando no hay nada programado?</h3>
      <p>
        Tu lista predeterminada, la que lleva la marca{" "}
        <strong>Default</strong>{" "}en la columna de Playlists.
        Todos los huecos de la semana recurren a ella, y por eso no se puede
        borrar.
      </p>
    </>
  )
}
