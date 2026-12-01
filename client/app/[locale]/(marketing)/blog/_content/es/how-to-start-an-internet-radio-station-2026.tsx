import Link from "next/link"
import type { ArticleTranslation } from "../articles"

export const meta = {
  title: "Cómo crear una emisora de radio por internet en 2026",
  description:
    "Todo lo que de verdad necesitas saber: comparativa de software, el equipo que importa, las licencias de música explicadas con honestidad y cómo conseguir tus primeros oyentes.",
  readingTime: "~10 minutos",
  faqs: [
    {
      question: "¿Puedo emitir radio por internet desde el móvil?",
      answer:
        "Sí. Las plataformas que funcionan en el navegador, como GoCast, van bien en el móvil. Mantén la pestaña del navegador en primer plano para que la emisión sea estable: los navegadores móviles frenan las pestañas en segundo plano. Para emisiones largas, usa un portátil o un ordenador de sobremesa.",
    },
    {
      question: "¿Qué diferencia hay entre la radio por internet y un podcast?",
      answer:
        "Un podcast son episodios grabados de antemano y publicados en un feed (Spotify, Apple Podcasts) que cada oyente escucha cuando quiere. La radio por internet es un stream de audio en directo o programado que los oyentes sintonizan en tiempo real. Algunas plataformas te permiten hacer las dos cosas.",
    },
    {
      question: "¿Cuánto cuesta tener una emisora de radio por internet?",
      answer:
        "Puedes tenerla gratis. El plan gratuito de GoCast cuesta $0, no pide tarjeta y admite hasta 100 oyentes simultáneos. Alojar AzuraCast por tu cuenta cuesta $5-15 al mes por el VPS. Las plataformas de pago van de $20/mes (GoCast Pro) a $29/mes (Radio.co) y $59+/mes (Live365, que incluye las licencias de música de EE. UU.). Lo que crece con la audiencia es el ancho de banda y, si pones música comercial, las licencias.",
    },
    {
      question: "¿Cuántos oyentes puede tener una emisora de radio por internet pequeña?",
      answer:
        "La mayoría de las emisoras pequeñas tienen entre 10 y 100 oyentes habituales. Las mejores emisoras independientes llegan a 1000-10.000. El crecimiento depende de lo concreto que sea tu nicho y de la constancia con la que emitas, no del equipo ni de la plataforma.",
    },
  ],
} satisfies Omit<ArticleTranslation, "Body">

export default function Body() {
  return (
    <>
      <p>
        Todas las guías que encontramos al investigar sobre radio por internet eran o bien
        un anuncio mal disimulado o bien textos de 2018 con enlaces rotos a programas que ya
        no existen. Así que hicimos el trabajo nosotros: probamos todas las plataformas
        importantes, sufrimos en primera persona el lío de las licencias y apuntamos lo que
        nos habría gustado que alguien nos contara al principio.
      </p>
      <p>
        Aquí están las decisiones reales que vas a tener que tomar: qué software usar, qué
        equipo importa de verdad, las licencias de música explicadas sin rodeos y cifras
        honestas sobre cómo crece una audiencia. Salta a la sección que necesites.
      </p>

      <h2>¿Qué tipo de emisora quieres montar?</h2>
      <p>
        La herramienta adecuada depende por completo de lo que quieras emitir. La mayoría de
        las guías se saltan esto y van directas al software, que es como recomendarte un
        coche antes de preguntarte si vas a cargar madera o a ir al centro a trabajar.
      </p>
      <ul>
        <li>
          <strong>Programas hablados, sermones, comentarios deportivos o podcasts en directo</strong>{" "}
          &mdash; Necesitas un micro y una plataforma que te deje salir en vivo rápido. Sin
          mesa de mezclas, sin automatizar listas. Las herramientas en el navegador lo
          resuelven en un minuto.
        </li>
        <li>
          <strong>Emisora musical que suena cuando no estás</strong>{" "} &mdash;
          Necesitas AutoDJ, un software que mantiene la música sonando 24/7 sin nadie a los
          mandos. AzuraCast, Radio.co y GoCast Pro lo tienen; el plan gratuito de la mayoría
          de las plataformas en el navegador, no.
        </li>
        <li>
          <strong>Emisora con varios DJ y programas con horario</strong>{" "} &mdash;
          Necesitas cuentas de usuario, una parrilla de programación y estadísticas de
          oyentes. Esto ya es terreno de plataformas gestionadas: Radio.co, Live365 o un
          AzuraCast bien configurado.
        </li>
        <li>
          <strong>Solo quieres probar</strong>{" "} &mdash;
          Empieza gratis. No gastes dinero en una afición que quizá dejes en tres semanas.
        </li>
      </ul>

      <h2>Cómo funciona de verdad la radio por internet</h2>
      <p>
        Antes de elegir software, conviene entender la mecánica básica. La radio por internet
        no es complicada, pero conocer las piezas hace que el resto de decisiones de esta
        guía tengan más sentido.
      </p>
      <p>
        Tu fuente de audio (micrófono, archivos de música, software de DJ) entra en
        un <strong>codificador</strong>&nbsp;que comprime el audio en tiempo real, normalmente
        a MP3 o AAC a 128&ndash;320 kbps. El codificador envía ese stream comprimido a
        un <strong>servidor de retransmisión</strong>{" "} (Icecast y Shoutcast son los dos
        principales). El servidor de retransmisión acepta las conexiones de los oyentes y
        reparte ese único stream a todos los que estén escuchando. Los oyentes lo oyen desde
        una página de reproductor, una app móvil o cualquier reproductor que acepte URL de
        stream.
      </p>
      <p>
        En las plataformas que funcionan en el navegador, como{" "}
        <a href="https://gocast.fm">GoCast</a>, el propio navegador hace de codificador:
        capta el audio de tu micro o de tus archivos, lo codifica y lo envía al servidor de
        retransmisión. Por eso no hay que descargar nada. Con montajes de escritorio como
        BUTT + Icecast, gestionas el codificador y el servidor por separado. Una cosa no
        quita la otra: con un plan de pago de GoCast puedes emitir desde el navegador una
        noche y conectar BUTT a la misma emisora a la siguiente.
      </p>
      <p>
        Las cifras clave: un stream de 128 kbps usa más o menos 1 Mbps de subida. Cada
        oyente simultáneo le cuesta al servidor unos 128 kbps de ancho de banda de salida.
        Una emisora con 100 oyentes a 128 kbps necesita unos 12,8 Mbps de ancho de banda en
        el servidor. Por eso el coste del alojamiento crece con la audiencia, y por eso los
        planes gratuitos limitan el número de oyentes. Ponemos cifras mensuales reales a todo
        esto en{" "}
        <Link href="/es/blog/how-much-does-it-cost-to-run-an-internet-radio-station">
          lo que cuesta de verdad tener una emisora
        </Link>
        .
      </p>

      <h2>Comparativa de software de radio por internet (2026)</h2>
      <p>
        Los hemos probado todos. Esto es lo que se siente al usarlos, no lo que dice su
        página de inicio.
      </p>

      <h3>Plataformas en el navegador (lo más fácil para empezar)</h3>
      <p>
        Te registras, pulsas emitir y ya estás al aire. Sin descargas, sin configurar
        servidores, sin enrutar audio ni depurar nada.
      </p>
      <p>
        <a href="https://gocast.fm"><strong>GoCast</strong></a>{" "} &mdash; Para ser
        transparentes: esta es nuestra plataforma. El plan gratuito cuesta $0, sin tarjeta y
        sin cuenta atrás de prueba: una emisora, 100 oyentes simultáneos, emisión desde el
        navegador con pulsar para hablar y bajada automática de la música, una cola de
        archivos con arrastrar y soltar, y una página de reproductor para compartir con los
        datos de la canción en vivo. El navegador se encarga de codificar el audio, lo que
        mantiene los costes de servidor lo bastante bajos como para ofrecer un plan gratuito
        de verdad y no una demo de dos semanas.
      </p>
      <p>
        Pro cuesta $20/mes y cubre lo que necesita una emisora cuando una pestaña del
        navegador se le queda pequeña: AutoDJ 24/7 desde una biblioteca de 3&nbsp;GB, emisión
        desde BUTT, Mixxx o cualquier codificador compatible con Icecast, una URL pública del
        stream que puedes dar a TuneIn o poner en Sonos, 1000 oyentes simultáneos,
        estadísticas de oyentes y un dominio propio. Lo explicamos todo en{" "}
        <Link href="/es/blog/keep-your-radio-station-on-air-24-7">
          cómo mantener una emisora al aire 24/7
        </Link>
        . Lo compras desde tu panel.
      </p>
      <p>
        Su punto fuerte: pasar de cero a estar en vivo en menos de un minuto. Su punto
        débil: el plan gratuito necesita, a propósito, que estés en el navegador. Cierras la
        pestaña y la emisora se calla, así que la programación desatendida las 24 horas
        requiere Pro.
      </p>

      <h3>Plataformas autoalojadas (el máximo control)</h3>
      <p>
        Instalas el software en un VPS que controlas tú. Toda la potencia y ninguna cuota de
        plataforma, más allá de los $5&ndash;15/mes del servidor.
      </p>
      <p>
        <a href="https://www.azuracast.com/"><strong>AzuraCast</strong></a>{" "} domina esta
        categoría. Incluye un panel web para DJ, AutoDJ con fundidos, programas con horario,
        peticiones de oyentes, publicación de podcasts y estadísticas. La instalación con
        Docker es mucho más sencilla que hace unos años.
      </p>
      <p>
        La pega: tienes que manejarte con SSH, Docker, registros DNS y certificados SSL. Si
        &ldquo;levantar un VPS&rdquo; te suena a chino, este no es tu punto de partida. La
        instalación lleva de 1 a 3 horas a alguien con experiencia en servidores, y puede
        llevarte una tarde entera si no la tienes.
      </p>

      <h3>Plataformas gestionadas de pago (el mínimo mantenimiento)</h3>
      <p>
        Otra persona se ocupa de la infraestructura. Tú pagas cada mes y te centras en el
        contenido.
      </p>
      <p>
        <a href="https://radio.co/"><strong>Radio.co</strong></a>{" "} empieza en $29/mes.
        Interfaz pulida, programación con horario, estadísticas, reproductores para insertar y
        un soporte que responde. La opción profesional segura.
      </p>
      <p>
        <a href="https://live365.com/"><strong>Live365</strong></a>{" "} empieza en unos $59/mes.
        Su gran atractivo es que los derechos van incluidos: se ocupan de las licencias de
        música en EE. UU. y en algunas otras regiones. Si quieres poner música comercial de
        forma legal sin tratar tú con SoundExchange, es el camino más sencillo.
      </p>
      <p>
        <a href="https://www.radioking.com/"><strong>RadioKing</strong></a>{" "} es la
        alternativa europea, con funciones parecidas y precios competitivos.
      </p>

      <h3>Software de escritorio (lo más potente, lo que más montaje pide)</h3>
      <p>
        <strong>BUTT (Broadcast Using This Tool)</strong>{" "} es gratuito, de código abierto
        y hace una sola cosa: capta el audio de tu ordenador y lo envía a un servidor Icecast
        o Shoutcast. Combínalo con <strong>Mixxx</strong>{" "} (software de DJ gratuito con
        fundidos, ecualizador y sincronización de tempo) y tendrás un equipo de emisión
        realmente potente.
      </p>
      <p>
        La contrapartida es la complejidad. Tienes que enrutar el audio entre aplicaciones,
        configurar aparte un servidor de streaming y averiguar cuál de los tres programas
        falla cuando algo se rompe.
      </p>
      <p>
        Conviene saberlo: no tienes por qué gestionar tú la parte del servidor. AzuraCast,
        Radio.co y GoCast Pro aceptan una conexión de fuente Icecast, así que BUTT o Mixxx
        pueden ser tu codificador mientras otro se ocupa del servidor de retransmisión, la
        página del reproductor y el ancho de banda. Te quedas con tu equipo de mezcla de
        escritorio y te quitas la parte más difícil del montaje.
      </p>

      <h2>Tabla comparativa rápida</h2>
      <table>
        <thead>
          <tr>
            <th>Herramienta</th>
            <th>Tiempo de montaje</th>
            <th>Coste</th>
            <th>Emisión desde el navegador</th>
            <th>AutoDJ</th>
            <th>Ideal para</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>GoCast</strong></td>
            <td>60 segundos</td>
            <td>Gratis, o $20/mes con Pro</td>
            <td>Sí</td>
            <td>Sí (Pro)</td>
            <td>Aficionados, podcasters, iglesias</td>
          </tr>
          <tr>
            <td>AzuraCast</td>
            <td>1&ndash;3 horas</td>
            <td>$5&ndash;15/mes de VPS</td>
            <td>Sí (Web DJ)</td>
            <td>Sí</td>
            <td>Usuarios técnicos</td>
          </tr>
          <tr>
            <td>Radio.co</td>
            <td>30 minutos</td>
            <td>$29&ndash;99/mes</td>
            <td>No</td>
            <td>Sí</td>
            <td>Emisoras profesionales</td>
          </tr>
          <tr>
            <td>Live365</td>
            <td>30 minutos</td>
            <td>$59+/mes</td>
            <td>No</td>
            <td>Sí</td>
            <td>Emisoras que necesitan licencias</td>
          </tr>
          <tr>
            <td>BUTT + Icecast</td>
            <td>2&ndash;4 horas</td>
            <td>Coste del servidor</td>
            <td>No</td>
            <td>No</td>
            <td>DJ con soltura técnica</td>
          </tr>
        </tbody>
      </table>
      <p>
        <strong>¿No sabes por dónde empezar?</strong>{" "} Si estás leyendo este artículo,
        GoCast o AzuraCast son probablemente tus dos mejores puntos de partida: gratis o
        baratos, capaces, y siempre puedes pasarte a una plataforma gestionada más adelante si
        se te quedan pequeños.
      </p>

      <h2>Equipo para emitir: lo que de verdad necesitas</h2>
      <p>
        Todos los vídeos de YouTube sobre &ldquo;cómo montar una emisora de radio&rdquo;
        enseñan un micrófono de $400, una interfaz de audio, una mesa de mezclas y espuma
        acústica. Es un equipo estupendo para alguien que ya tiene audiencia. Y una lista de
        la compra pésima para alguien que no ha emitido ni una vez.
      </p>
      <p><strong>Para empezar a emitir hoy:</strong></p>
      <ul>
        <li>Un ordenador (o el móvil, si no hay otra cosa)</li>
        <li>Internet con al menos 1 Mbps de subida (suficiente para un stream de 128 kbps)</li>
        <li>Cualquier micrófono: el que lleva tu portátil sirve para tus primeras emisiones</li>
      </ul>
      <p>
        Y ya está. Hicimos emisiones de prueba durante meses con un micro de condensador USB
        de $40 y el sonido aguantó bien.
      </p>
      <p><strong>Cuando quieras mejorar (no antes):</strong></p>
      <ul>
        <li>
          Micro de condensador USB, entre $60&ndash;150: el Audio-Technica AT2020 USB+ y el
          Blue Yeti son buenas opciones, con muchas guías de configuración en internet
        </li>
        <li>Filtro antipop ($10&ndash;15): elimina los golpes de aire en la P y la B</li>
        <li>Auriculares cerrados ($30&ndash;100): escucha tu emisión sin acoples</li>
      </ul>
      <p><strong>No lo compres todavía:</strong></p>
      <ul>
        <li>Mesas de mezclas o interfaces de audio: solo sirven con varios micros o instrumentos</li>
        <li>Micrófonos XLR: necesitan una interfaz de audio que probablemente no te hace falta</li>
        <li>Micros profesionales de Shure o Electro-Voice: son excesivos hasta que tu audiencia note la diferencia</li>
      </ul>
      <p>
        Compra equipo cuando te lo pidan los oyentes, no antes de tenerlos.
      </p>

      <h2>Una nota rápida sobre las licencias de música</h2>
      <p>
        Si emites contenido hablado (podcasts, sermones, comentarios deportivos,
        entrevistas), las licencias no te afectan en absoluto. Sáltate esta parte.
      </p>
      <p>
        Si quieres poner música, el camino más sencillo es la <strong>música libre de
        derechos</strong>. Su calidad ha mejorado muchísimo. Sitios como{" "}
        <a href="https://freemusicarchive.org/">Free Music Archive</a>,{" "}
        <a href="https://mixkit.co/free-stock-music/">Mixkit</a>,{" "}
        <a href="https://www.chosic.com/free-music/">Chosic</a> y{" "}
        <a href="https://dig.ccmixter.org/free">ccMixter</a>{" "} tienen grandes catálogos de
        temas que puedes emitir libremente. Muchos artistas independientes también publican
        música con licencias Creative Commons que permiten emitirla citando la autoría.
      </p>
      <p>
        Si quieres poner música comercial o de grandes discográficas, necesitas las licencias
        correspondientes (SoundExchange, ASCAP, BMI, etc. en EE. UU.; otros países tienen sus
        equivalentes). Plataformas como{" "}
        <a href="https://live365.com/">Live365</a>{" "} incluyen las licencias en la cuota
        mensual, lo que simplifica mucho el proceso. Pero para empezar, la música libre de
        derechos lo mantiene todo sencillo y te deja centrarte primero en construir tu emisora
        y tu audiencia.
      </p>

      <h2>Cómo conseguir tus primeros oyentes (cifras realistas)</h2>
      <p>
        Emitir es lo fácil. Que te encuentren es el verdadero reto, y conviene ser honestos
        con las cifras.
      </p>
      <p><strong>Crecimiento típico de una emisora de radio por internet nueva:</strong></p>
      <ul>
        <li>Semana 1: 3&ndash;10 oyentes, casi todos gente a la que se lo dijiste tú</li>
        <li>Mes 1: 10&ndash;30 habituales si emites con un horario constante</li>
        <li>Mes 6: 50&ndash;200 habituales con promoción activa y un nicho claro</li>
        <li>Año 1: 200&ndash;1000 habituales si tu contenido es algo que la gente busca</li>
      </ul>
      <p>
        Estas cifras parecen pequeñas al lado de los podcasts o los canales de YouTube, pero
        los oyentes de radio por internet se comportan de otra manera: vuelven una y otra vez,
        a menudo durante horas. Diez oyentes fieles cada semana son una audiencia real. No te
        compares con emisoras de FM que tienen décadas de marca y una frecuencia asignada por
        el Estado.
      </p>

      <h3>Lo que de verdad hace crecer una audiencia</h3>
      <p>
        <strong>La constancia gana a todo.</strong>{" "} Una emisora que sale en vivo a las 7
        de la tarde todos los jueves gana más audiencia que otra que emite al azar cuatro
        veces al mes. Comprométete con un horario durante al menos ocho semanas antes de
        sacar conclusiones. La mayoría lo deja antes de que su audiencia haya tenido tiempo de
        coger el hábito.
      </p>
      <p>
        <strong>Lo concreto genera fidelidad.</strong>{" "} &ldquo;Jazz indie del noroeste del
        Pacífico&rdquo; atraerá oyentes más fieles que &ldquo;música que me gusta&rdquo;.
        Cuanto más estrecho sea el nicho, más probable es que quien busque justo eso te
        encuentre y se quede.
      </p>
      <p>
        <strong>Pónselo facilísimo a quien quiera escucharte.</strong>{" "} Pon el enlace de tu
        emisora en tus biografías de redes sociales, en tu firma de correo y en tus perfiles
        de foros. Si alguien tiene que buscar tu emisora, la mayoría no se molestará.
      </p>
      <p>
        <strong>Haz promoción cruzada con otras emisoras pequeñas.</strong>{" "} Los DJ se
        mencionan unos a otros. Las emisoras comparten los enlaces de las demás. A un oyente
        que disfruta de una emisora pequeña probablemente le guste otra: la radio por internet
        siempre ha crecido en colaboración.
      </p>
      <p>
        <strong>Ve a donde ya están tus oyentes.</strong>{" "} Subreddits de tu género,
        servidores de Discord, grupos de Facebook. Participa de verdad y menciona tu emisora
        cuando venga a cuento: no como spam, sino como parte de la comunidad.
      </p>
      <p>
        <strong>Emite eventos en directo.</strong>{" "} Un concierto local, un oficio
        religioso, un partido: ofrecer la emisión en directo a quien no puede ir es una de las
        formas más rápidas de convertir a oyentes nuevos en habituales.
      </p>

      <h3>Lo que no funciona tan bien como dicen</h3>
      <ul>
        <li>
          <strong>Dar de alta la emisora en directorios</strong>{" "} (TuneIn, Radio Garden)
          &mdash; aprobación lenta y poca conversión. Merece la pena hacerlo en algún momento,
          pero no es una estrategia de crecimiento.
        </li>
        <li>
          <strong>Anuncios de pago</strong>{" "} &mdash; el coste por oyente conseguido es
          brutal para una emisora de aficionado.
        </li>
        <li>
          <strong>&ldquo;Hacerse viral&rdquo;</strong>{" "} &mdash; no es una estrategia. Si
          pasa, genial. No hagas planes contando con ello.
        </li>
      </ul>

      <h2>El camino más sencillo de cero a estar en vivo</h2>
      <p>
        Si empezáramos hoy una emisora sin ninguna experiencia:
      </p>
      <ol>
        <li>
          Elige una herramienta de la tabla comparativa de arriba. ¿Dudas? Empieza con algo
          gratuito y que funcione en el navegador: siempre puedes cambiar más adelante.
        </li>
        <li>Crea una emisora con un nombre fácil de recordar y un género lo bastante concreto como para que alguien lo busque.</li>
        <li>Usa música libre de derechos o contenido hablado en las primeras emisiones. Así te quitas de encima el tema de las licencias mientras aprendes.</li>
        <li>Comprométete con un horario. Una hora a la semana es suficiente: la constancia importa más que la duración.</li>
        <li>Díselo en persona a diez personas. No una publicación en redes: un mensaje directo a diez personas concretas.</li>
        <li>Emite durante ocho semanas antes de valorar si &ldquo;funciona&rdquo;.</li>
        <li>Ajusta según lo que aprendas. Ocho emisiones te enseñarán más que otros diez artículos.</li>
      </ol>
      <p>
        Lo más difícil de la radio por internet no es la tecnología; hace años que no lo es.
        Lo más difícil es aparecer con constancia mientras tu audiencia todavía es pequeña.
        Todas las emisoras que merecen la pena pasaron por esa misma fase. Las que lo
        consiguieron son las que siguieron emitiendo de todos modos.
      </p>

      <h2>Preguntas frecuentes</h2>

      <h3>¿Puedo emitir desde el móvil?</h3>
      <p>
        Sí, con plataformas que funcionan en el navegador, como{" "}
        <a href="https://gocast.fm">GoCast</a>. Emitir desde el móvil funciona para sesiones
        cortas, pero los navegadores móviles frenan mucho las pestañas en segundo plano:
        mantén la pestaña en primer plano para que la emisión sea estable. Para cualquier cosa
        de más de una hora, usa un portátil o un ordenador de sobremesa.
      </p>

      <h3>¿Qué diferencia hay entre la radio por internet y un podcast?</h3>
      <p>
        Un podcast son episodios grabados de antemano y publicados en un feed (Spotify, Apple
        Podcasts) que cada oyente escucha cuando quiere. La radio por internet es un stream de
        audio en directo o programado que los oyentes sintonizan en tiempo real. Algunas
        plataformas difuminan la frontera (puedes grabar una emisión en directo y publicarla
        después como episodio de podcast), pero la experiencia de fondo es distinta. La radio
        es una cita.
      </p>

      <h3>¿Cuántos oyentes puede tener, siendo realistas, una emisora pequeña?</h3>
      <p>
        La mayoría de las emisoras de radio por internet pequeñas se estabilizan entre 10 y
        100 oyentes habituales. Las mejores emisoras independientes llegan a 1000&ndash;10.000.
        El techo depende casi por completo de lo concreto que sea tu nicho y de la constancia
        con la que emitas, no del equipo ni de la plataforma.
      </p>
    </>
  )
}
