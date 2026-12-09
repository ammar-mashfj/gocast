import Link from "next/link"
import type { ArticleTranslation } from "../articles"

export const meta = {
  title: "Cómo mantener tu emisora de radio por internet al aire 24/7",
  description:
    "Tu emisora ya puede seguir sonando cuando no estás. Qué hay de nuevo en GoCast, todo lo que ya hace el plan Free y cómo conseguir Pro.",
  readingTime: "~7 minutos",
  faqs: [
    {
      question: "¿Mi emisora de radio por internet sigue sonando si cierro el portátil?",
      answer:
        "Con GoCast Pro, sí: la música que has subido sigue sonando y el enlace que usan tus oyentes sigue funcionando. En el plan Free, emitir requiere que estés en el navegador, así que la emisora se calla cuando cierras la pestaña. Tu página del reproductor sigue disponible en ambos casos, y quien llegue a ella puede pedir que le avisemos por correo la próxima vez que salgas en vivo.",
    },
    {
      question: "¿Tengo que pagar para crear una emisora de radio por internet en GoCast?",
      answer:
        "No. El plan Free es gratis para siempre y sin tarjeta: emisión desde el navegador con pulsar para hablar, una cola de archivos con arrastrar y soltar, una página del reproductor para compartir con los datos de la canción en vivo y hasta 100 oyentes a la vez. Pro añade música que suena 24/7 mientras no estás.",
    },
    {
      question: "¿Qué pasa con el AutoDJ cuando salgo en vivo?",
      answer:
        "La música se para y tomas el control al instante. Cuando terminas, vuelve a sonar. Los oyentes siguen conectados en los dos cambios, así que nadie tiene que volver a abrir el enlace.",
    },
    {
      question: "¿Cuánta música puedo subir al AutoDJ?",
      answer:
        "3 GB por emisora, compartidos entre tu música y tus cuñas: más o menos de 30 a 35 horas.",
    },
    {
      question: "¿Cuánto cuesta GoCast Pro?",
      answer:
        "$20 al mes, o menos al mes si pagas por adelantado. Lo compras desde tu panel y se activa en cuanto se confirma el pago. Se paga por adelantado por el periodo que elijas, no se renueva solo y puedes cancelarlo cuando quieras.",
    },
    {
      question: "¿Puedo emitir en GoCast desde BUTT o Mixxx?",
      answer:
        "Sí, con Pro. Tu emisora habla el protocolo de fuente de Icecast 2, así que BUTT, Mixxx, RadioDJ, Audio Hijack y cualquier otro programa que lo use se conectará a ella. La dirección del servidor, el puerto, el punto de montaje y la clave de emisión están en la página de ajustes de tu emisora; elige Icecast 2 como tipo de servidor, no Shoutcast. (OBS es la única excepción: envía RTMP, que es streaming de vídeo, y no puede emitir en una emisora de radio.)",
    },
  ],
} satisfies Omit<ArticleTranslation, "Body">

export default function Body() {
  return (
    <>
      <p>
        La mayoría de quienes montan una emisora descubren lo mismo hacia la
        segunda semana: la emisora solo existe mientras están sentados delante.
        Cierras la pestaña del navegador, apagas el portátil y se hace el
        silencio. Quien sintoniza una hora después no oye nada, y no vuelve a
        intentarlo.
      </p>
      <p>
        Emitir ha sido gratis aquí desde el principio, y lo sigue siendo:
        micrófono, música desde tu portátil, una página que puedes compartir y
        cien personas escuchando a la vez. Lo que trae esta versión es la otra
        mitad: tu emisora sigue sin ti, pone la música que has subido, mete tus
        propios identificadores y te devuelve el micrófono en el momento en que
        sales en vivo.
      </p>
      <p>
        Esto es lo nuevo, lo que tienes sin pagar y cómo conseguir Pro si lo
        quieres.
      </p>

      <h2>Por qué se callan las emisoras pequeñas</h2>
      <p>
        Una emisora que suena las 24 horas necesita tres cosas, y la mayoría de
        los montajes caseros solo consiguen dos.
      </p>
      <p>
        Necesita <strong>algo que sonar cuando no estás</strong>. Necesita{" "}
        <strong>un enlace que siga funcionando</strong>{" "}
        incluso en los huecos, para que los oyentes no se queden fuera del stream
        y tengan que volver a buscarlo. Y necesita <strong>un relevo limpio</strong>{" "}
        entre tú y la música, lo bastante rápido como para que nadie note el
        empalme.
      </p>
      <p>
        Esto último es lo que te hace perder audiencia sin que te des cuenta. Si
        tu stream se corta unos segundos cada vez que te sientas a hablar, la
        gente aprende a dejar de escuchar.
      </p>

      <h2>Qué hay de nuevo</h2>

      <h3>Tu música suena cuando no estás</h3>
      <p>
        Sube canciones a tu emisora, arrástralas en el orden que quieras y
        sonarán siempre que no estés en vivo; al terminar, vuelven a empezar
        desde el principio. Lo llamamos AutoDJ.
      </p>
      <p>
        Es tu propia música, no un fondo compartido de música de archivo, así que
        decides exactamente qué suena. Eso también significa que las licencias
        corren de tu cuenta, algo que explicamos en nuestra{" "}
        <Link href="/es/blog/how-to-start-an-internet-radio-station-2026">
          guía para crear una emisora de radio por internet
        </Link>
        . Cada emisora tiene 3&nbsp;GB de espacio: más o menos de 30 a 35 horas
        de música, suficiente para que un oyente habitual no oiga la misma tanda
        dos veces en un día.
      </p>

      <h3>Salir en vivo toma el control al instante</h3>
      <p>
        Cuando sales en vivo, la música se para y entras tú. Cuando terminas, la
        música vuelve a sonar. Los oyentes siguen conectados en los dos cambios:
        nadie se cae y nadie tiene que volver a abrir el enlace.
      </p>
      <p>
        Lo mismo pasa si se te cae internet en mitad del programa. Tus oyentes
        oyen que la emisora sigue en vez de oír silencio, y tú vuelves a entrar
        cuando recuperas la conexión.
      </p>

      <h3>Identificadores y cuñas</h3>
      <p>
        Las cuñas se suben aparte de tu música y se colocan solas. Tú eliges cada
        cuánto, de tres maneras:
      </p>
      <ul>
        <li>
          <strong>Por número de canciones</strong>{" "}&mdash; una cada pocas
          canciones. Va bien para la imagen de la emisora, porque nunca cae en
          mitad de una canción.
        </li>
        <li>
          <strong>Por reloj</strong>{" "}&mdash; una cada tantos minutos, en la
          primera pausa después de que se cumpla el tiempo.
        </li>
        <li>
          <strong>A horas fijas</strong>{" "}&mdash; en el :00 y el :30, por
          ejemplo. Va bien para identificadores legales y menciones de
          patrocinadores, porque entran en punto: el AutoDJ elige canciones que
          terminen a tiempo y, si ninguna lo hace, la canción que está sonando se
          funde.
        </li>
      </ul>
      <p>
        Suenan en orden aleatorio de entre las que subas, así que unas pocas no
        acaban sonando a bucle.
      </p>

      <h3>Todo suena al mismo volumen</h3>
      <p>
        Al subir un archivo se comprueban dos cosas: lo fuerte que suena y si
        tiene silencio al principio o al final. Las dos se corrigen al
        reproducirlo. Una grabación antigua y floja y una nueva y fuerte quedan al
        mismo nivel, y un archivo con tres segundos de nada al principio no mete
        tres segundos de nada en tu emisora.
      </p>

      <h3>Un interruptor para la propia emisora</h3>
      <p>
        Tu emisora ahora es algo que enciendes, aparte de que tú cojas el
        micrófono. Lo hace un botón en la página de la emisora, y siempre te dice
        cómo están las cosas: fuera del aire, arrancando, al aire, en vivo o, si
        algo ha fallado entre tú y tu audiencia, sin llegar a los oyentes.
      </p>
      <p>
        Si una emisora acaba al aire sin hacer ningún sonido, sin nadie emitiendo
        y sin nada en cola, se apaga sola. Una emisora que pone música a una sala
        vacía se deja tal cual: eso es la función haciendo su trabajo, no algo que
        haya que limpiar.
      </p>

      <h3>Puedes ver lo que está pasando</h3>
      <p>
        La página de la emisora te dice de un vistazo cómo van las cosas: cuánta
        gente está escuchando ahora mismo, qué suena, qué viene a continuación y
        cómo fueron tus programas de las dos últimas semanas, incluida la mayor
        audiencia que tuviste.
      </p>

      <h2>Lo que tienes sin pagar</h2>
      <p>
        Free no es una prueba ni una demo. No hay tarjeta, ni cuenta atrás, ni
        nada que deje de funcionar a las dos semanas. Una emisora Free es una
        emisora de verdad:
      </p>
      <ul>
        <li>
          Emite desde tu navegador: micrófono, pulsar para hablar que baja la
          música mientras hablas y una cola con arrastrar y soltar para poner
          canciones desde tu propio ordenador durante el programa.
        </li>
        <li>
          Cien personas pueden escuchar a la vez. Para que te hagas una idea, la
          mayoría de las emisoras pequeñas se quedan entre diez y cien oyentes
          habituales, así que no es un cupo de prueba: es margen real para crecer.
        </li>
        <li>
          Una página del reproductor que puedes compartir en cualquier sitio, con
          lo que está sonando ahora y un contador en vivo de quién está
          escuchando.
        </li>
        <li>
          Quien encuentre tu emisora mientras está apagada puede pedir que le
          avisemos por correo la próxima vez que salgas en vivo, así que tu
          audiencia crece entre programas aunque no suene nada.
        </li>
        <li>
          Tantas emisiones como quieras, tan largas como quieras. No se mide nada.
        </li>
      </ul>
      <p>
        Muchas emisoras nunca necesitan más. Si haces un programa a la semana y
        avisas a la gente de cuándo estás, Free hace todo el trabajo. Pro es para
        cuando quieres que la emisora siga ahí entre tus programas.
      </p>

      <h2>Free y Pro</h2>
      <table>
        <thead>
          <tr>
            <th>&nbsp;</th>
            <th>Free</th>
            <th>Pro &mdash; $20 al mes</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Emisión desde el navegador, pulsar para hablar, cola de archivos</td>
            <td>Sí</td>
            <td>Sí</td>
          </tr>
          <tr>
            <td>Página del reproductor para compartir con datos de la canción en vivo</td>
            <td>Sí</td>
            <td>Sí</td>
          </tr>
          <tr>
            <td>Aviso por correo a los oyentes cuando sales en vivo</td>
            <td>Sí</td>
            <td>Sí</td>
          </tr>
          <tr>
            <td>Cuánto puedes emitir</td>
            <td>Sin límite</td>
            <td>Sin límite</td>
          </tr>
          <tr>
            <td>Oyentes a la vez</td>
            <td>100</td>
            <td>1000</td>
          </tr>
          <tr>
            <td>Música 24/7 cuando no estás</td>
            <td>&mdash;</td>
            <td>3&nbsp;GB por emisora</td>
          </tr>
          <tr>
            <td>Cuñas e identificadores</td>
            <td>&mdash;</td>
            <td>Sí</td>
          </tr>
          <tr>
            <td>Emisión desde BUTT, Mixxx o apps similares</td>
            <td>&mdash;</td>
            <td>Sí</td>
          </tr>
          <tr>
            <td>Enlace del stream para TuneIn y Sonos</td>
            <td>&mdash;</td>
            <td>Sí</td>
          </tr>
          <tr>
            <td>Dominio propio y estadísticas de oyentes</td>
            <td>&mdash;</td>
            <td>Sí</td>
          </tr>
        </tbody>
      </table>

      <h2>Cómo conseguir Pro</h2>
      <p>
        Pro cuesta $20 al mes, o menos al mes si pagas 3, 6 o 12 meses por
        adelantado. Lo compras desde tu panel.
      </p>
      <ol>
        <li>
          <Link href="/auth/register">Regístrate gratis</Link>{" "} y prepara tu
          emisora: nombre, género e imagen.
        </li>
        <li>
          Abre la página <strong>Library</strong>{" "} de tu emisora, o usa{" "}
          <strong>Get Pro</strong>{" "} en la barra lateral.
        </li>
        <li>
          Elige un periodo y paga. Si tienes un cupón, introdúcelo antes de pagar.
        </li>
      </ol>
      <p>
        Pro se activa en cuanto se confirma el pago, y el panel se actualiza
        solo.
      </p>
      <p>
        Pro se paga por adelantado por el periodo que elijas y no se renueva
        solo. Puedes cancelarlo cuando quieras y te devolvemos lo que pagaste,
        menos los meses que hayas usado al precio mensual; y lo que hayas subido
        sigue siendo tuyo en cualquier caso. Para ver dónde queda esto frente a
        todo lo demás que paga una emisora, lee{" "}
        <Link href="/es/blog/how-much-does-it-cost-to-run-an-internet-radio-station">
          lo que cuesta de verdad tener una emisora
        </Link>
        .
      </p>

      <h2>Lo que viene</h2>
      <p>
        Los programas con horario son lo que estamos construyendo ahora: eliges
        una hora y tu programa entra en la rotación cuando llega, sin que tengas
        que estar ahí para pulsar nada.
      </p>
      <p>
        Mientras tanto, hay un truco que te lleva casi hasta ahí. Tu biblioteca
        muestra la duración de cada canción y la duración total de la rotación,
        así que puedes calcular dónde cae el bucle y ordenarlo a tu gusto: un
        bloque de dos horas de música antes de la franja que te importa te deja
        donde quieres estar. Y como salir en vivo entra al instante, un programa
        que empieza a las ocho empieza a las ocho: pulsas el botón, la música se
        para y estás en vivo.
      </p>
      <p>
        Los accesos separados para un equipo de DJ y una app para emitir desde el
        móvil van para más largo, y preferimos decirlo claramente antes que dejar
        que lo descubras en la tercera semana.
      </p>
      <p>
        Lo que sí está resuelto es lo que acaba con la mayoría de las emisoras
        pequeñas: quedarse en silencio en cuanto quien la lleva se levanta. Una
        emisora que siempre está sonando le da a la gente un motivo para volver;
        y si prefieres conseguirlo con un programa semanal y una lista de correo,
        eso es gratis y también funciona. Que vuelvan es lo único que importa, y
        hay más de una forma de ganárselo.
      </p>

      <h2>Preguntas frecuentes</h2>

      <h3>¿Mi emisora sigue sonando si cierro el portátil?</h3>
      <p>
        Con Pro, sí. La música que has subido sigue sonando y el enlace sigue
        funcionando. En el plan Free, emitir requiere que estés en el
        navegador: la emisora se calla cuando cierras la pestaña y se apaga sola
        unos minutos después. Tu página sigue disponible en ambos casos, y quien
        llegue a ella puede pedir que le avisemos por correo la próxima vez que
        estés en vivo.
      </p>

      <h3>¿Necesito Pro para crear una emisora?</h3>
      <p>
        No. Te registras, le pones nombre a tu emisora y puedes estar emitiendo
        para cien personas en un minuto, sin introducir ninguna tarjeta. La
        mayoría de las emisoras deberían empezar gratis y plantearse Pro solo
        cuando sepan que quieren estar al aire entre programas.
      </p>

      <h3>¿Qué pasa con la música cuando salgo en vivo?</h3>
      <p>
        Se para y tomas el control al instante. Cuando terminas, vuelve a sonar.
        Los oyentes siguen conectados en los dos cambios, así que nadie tiene que
        volver a abrir el enlace.
      </p>

      <h3>¿Cuánta música puedo subir?</h3>
      <p>
        3&nbsp;GB por emisora, compartidos entre tu música y tus cuñas. Son más o
        menos de 30 a 35 horas.
      </p>

      <h3>¿Cuánto cuesta Pro?</h3>
      <p>
        $20 al mes, y lo compras desde tu panel. No se renueva solo y puedes
        cancelarlo cuando quieras.
      </p>

      <h3>¿Puedo usar BUTT o Mixxx en lugar del navegador?</h3>
      <p>
        Sí, con Pro. Tu emisora habla el protocolo de fuente de Icecast 2, así que
        BUTT, Mixxx, RadioDJ, Audio Hijack y cualquier otro programa que lo use se
        conectará a ella. La dirección del servidor, el puerto, el punto de
        montaje y la clave de emisión están en la página de ajustes de tu emisora;
        elige Icecast 2 como tipo de servidor, no Shoutcast. OBS es la única
        excepción: envía RTMP, que es streaming de vídeo, y no puede emitir en una
        emisora de radio.
      </p>
    </>
  )
}
