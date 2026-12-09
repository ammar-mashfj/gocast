import Link from "next/link"
import type { ArticleTranslation } from "../articles"

export const meta = {
  title: "Cómo funciona de verdad una radio por internet",
  description:
    "De un portátil que no puede dormirse nunca a un sistema de streaming en condiciones: las cuatro tareas que toda emisora tiene que cumplir, dónde falla la versión casera y cómo resuelve GoCast cada una.",
  metaDescription:
    "Del portátil que no puede dormirse a un sistema de streaming: las cuatro tareas de una emisora, dónde fallan los montajes caseros y cómo las cubre GoCast.",
  readingTime: "~8 minutos",
  faqs: [
    {
      question: "¿Mi ordenador tiene que estar encendido para que suene mi emisora?",
      answer:
        "Solo si alojas todo el sistema en casa. En GoCast la fuente de audio funciona en nuestros servidores: en Pro, la música que subes suena las 24 horas tengas el ordenador encendido o no, y en el plan gratuito tu ordenador solo importa mientras estás en vivo.",
    },
    {
      question: "¿Qué son Icecast, Shoutcast y Liquidsoap?",
      answer:
        "Las piezas clásicas de la parte de servidor de la radio por internet. Icecast y Shoutcast son servidores de streaming: reciben un stream codificado y sirven una copia a cada oyente. Liquidsoap es un motor de emisión: reproduce la biblioteca musical y cambia entre la música y la entrada en vivo. Las plataformas alojadas gestionan este tipo de software por ti.",
    },
    {
      question: "¿Cómo reciben los oyentes el stream de una radio por internet?",
      answer:
        "El reproductor de cada oyente abre una conexión a la URL de la emisora y recibe su propia copia continua del audio. Por eso el ancho de banda de una radio crece con la audiencia: cien oyentes son cien copias simultáneas, unos 13 Mbps a 128 kbps.",
    },
    {
      question: "¿Por qué todas las plataformas de radio tienen un límite de oyentes?",
      answer:
        "Porque cada oyente es una copia completa del stream que sale del ancho de banda de la plataforma, a todas horas. Los límites de oyentes son la estructura de costes a la vista: en GoCast, 100 oyentes a la vez en Free y 1000 en Pro.",
    },
    {
      question: "¿Puedo alojar yo mismo una radio por internet en vez de usar una plataforma?",
      answer:
        "Sí: un VPS con AzuraCast es el camino habitual, por entre $5 y $15 al mes más tu tiempo. Deja de ser barato en cuanto cuentas las tardes dedicadas a mantenerlo, y en cuanto tu audiencia supera el tráfico que incluye el servidor.",
    },
  ],
} satisfies Omit<ArticleTranslation, "Body">

export default function Body() {
  return (
    <>
      <p>
        Desde el lado del oyente, la radio por internet parece magia: pulsas
        play en cualquier rincón del planeta y la emisora simplemente{" "}
        <em>está ahí</em>, a mitad de canción, como si te hubiera estado
        esperando. Desde el lado de quien emite, es una máquina con cuatro
        piezas móviles, y la forma más rápida de entenderla es montarla primero
        de la peor manera posible, con un portátil en un rincón de la
        habitación que no puede dormirse nunca, y ver dónde se rompe.
      </p>
      <p>
        Eso es lo que hace este artículo. Al terminar sabrás qué hace de verdad
        cualquier plataforma de radio por dentro, por qué falla la versión del
        portátil en el rincón y qué hicimos en GoCast con cada uno de esos
        fallos.
      </p>

      <h2>Toda la máquina en una frase</h2>
      <p>
        Una emisora de radio es una señal de audio continua, comprimida en un
        stream y copiada una vez por cada oyente. Todo lo demás son detalles.
        Cuatro tareas lo hacen posible:
      </p>
      <ul>
        <li>
          <strong>La fuente</strong>: algo tiene que producir audio cada
          segundo del día. Tu voz, una lista, o las dos por turnos.
        </li>
        <li>
          <strong>El codificador</strong>: algo tiene que comprimir ese audio
          en un stream lo bastante ligero para enviarlo por internet.
        </li>
        <li>
          <strong>El servidor</strong>: algo tiene que recibir ese único stream
          y entregar una copia aparte a cada oyente que se conecta.
        </li>
        <li>
          <strong>El enlace</strong>: una URL que siempre apunta a la emisora,
          para que los oyentes puedan encontrarla, compartirla y volver a ella.
        </li>
      </ul>
      <p>
        La limitación que define la radio está en la tercera tarea: cada oyente
        es una copia completa del stream. Diez oyentes son diez copias saliendo;
        cien son cien. Quédate con esto, porque explica casi todos los precios
        y todos los límites de la radio por internet.
      </p>

      <h2>Montarlo a lo difícil: el portátil 24 horas</h2>
      <p>
        Esta es la versión que la gente intenta de verdad, porque cada pieza es
        gratis. Un portátil ejecuta un reproductor con una lista larguísima: esa
        es la fuente. A su lado, una app codificadora como BUTT captura el audio
        y lo comprime. El stream va a un software de servidor como Icecast, a
        veces alquilado y a veces, heroicamente, funcionando en el mismo
        portátil, con el router de casa abriendo un puerto al mundo. El enlace
        es la IP de tu casa con un número de puerto al final.
      </p>
      <p>
        Y funciona. Durante un tiempo funciona de verdad, y tiene su gracia
        hacerlo una vez solo para ver la máquina en marcha. Luego llega la
        realidad, más o menos en este orden.
      </p>

      <h3>El portátil no puede pararse</h3>
      <p>
        La fuente tiene que producir audio cada segundo, así que el portátil no
        puede dormirse nunca, ni actualizarse, ni reiniciarse, ni usarse para
        nada más. Una actualización del sistema a las 3 de la madrugada son
        seis horas de silencio que descubres en el desayuno. Un corte de luz es
        una emisora muda hasta que llegas a casa. La máquina se convierte en un
        electrodoméstico alrededor del cual vives, y lo primero que aprende
        cualquier emisora con recorrido es que los ordenadores domésticos no
        son electrodomésticos.
      </p>

      <h3>El ancho de banda de subida se agota casi enseguida</h3>
      <p>
        Recuerda: una copia por oyente. Un stream a 128 kbps necesita 128 kbps
        de subida <em>por oyente, sin parar</em>. Diez oyentes son unos
        1,3 Mbps sostenidos; cien son 13 Mbps, día y noche, en una conexión
        doméstica donde la subida es el lado estrecho. En algún punto entre
        diez y treinta oyentes, la conexión de casa sencillamente no da más, y
        se agota en el peor momento: justo cuando la gente por fin aparece.
      </p>

      <h3>El enlace no deja de romperse</h3>
      <p>
        Las conexiones domésticas cambian de IP cuando al proveedor le parece.
        La dirección que publicaste por todas partes el lunes no apunta a nada
        el jueves, y cada oyente que la guardó se ha perdido. Las audiencias de
        radio se construyen con costumbre: un enlace que cambia es una emisora
        que vuelve a empezar una y otra vez.
      </p>

      <h3>Nadie te avisa de que se ha quedado en silencio</h3>
      <p>
        El codificador se cuelga, la lista se topa con un archivo dañado, el
        reproductor se para, y el stream sigue adelante, emitiendo silencio con
        total fidelidad. Desde donde estás todo parece ir bien, porque no estás
        ahí: estás durmiendo. El silencio es el fallo del que nada te avisa, y
        te cuesta oyentes que nunca te explican por qué se fueron.
      </p>

      <h3>Salir en vivo deja un hueco</h3>
      <p>
        La lista es un programa que alimenta el codificador; tu micrófono es
        otro. Cambiar entre ellos significa parar uno y arrancar el otro, y en
        ese hueco los oyentes se desconectan. Quien haya intentado empezar su
        programa semanal haciendo clic a toda prisa entre dos apps mientras el
        stream se cae conoce bien ese momento. Las costuras son donde las
        emisoras caseras suenan a caseras.
      </p>

      <h3>Cada archivo suena a un volumen distinto</h3>
      <p>
        Un ripeo flojito de un disco de 2004 junto a un máster moderno a todo
        volumen obliga a tus oyentes a pelearse con la rueda del volumen toda
        la noche. Añade los archivos con tres segundos de nada al principio y
        la rotación empieza a tener pequeños huecos de silencio que suenan a
        avería. Cada detalle es mínimo, pero juntos marcan la diferencia entre
        sonar a emisora y sonar a carpeta de MP3.
      </p>

      <h2>La solución de siempre: llevarlo todo a un servidor</h2>
      <p>
        Todos esos problemas tienen la misma raíz: la máquina que emite vive en
        tu casa. Así que la solución tradicional es trasladar todo el sistema a
        un servidor alquilado, una máquina en un centro de datos que nunca
        duerme, con mucho ancho de banda de subida y una dirección que no
        cambia.
      </p>
      <p>
        Así es como se hace de verdad. Un motor de emisión como Liquidsoap
        reproduce la biblioteca musical y gestiona el paso al directo; un
        servidor de streaming como Icecast recibe el stream codificado y sirve
        las copias; y un paquete como AzuraCast envuelve los dos en una
        interfaz web. Resuelve el portátil, el ancho de banda y el enlace de
        una sola vez.
      </p>
      <p>
        Lo que no resuelve es quién lo gestiona, porque ahora eres tú.
        Instalarlo, actualizarlo, leer los logs cuando el stream se cae a
        medianoche, darte cuenta de que el disco se ha llenado. Alojarlo tú
        convierte la afición de emitir en la afición de administrar sistemas,
        que es una afición estupenda si es la que querías. Le hemos puesto
        cifras reales a ese intercambio en{" "}
        <Link href="/es/blog/how-much-does-it-cost-to-run-an-internet-radio-station">
          lo que cuesta de verdad tener una emisora
        </Link>
        ; la versión corta es que el servidor de $5 solo cuesta $5 si tus
        tardes no valen nada.
      </p>

      <h2>La misma máquina, tal como la gestiona GoCast</h2>
      <p>
        GoCast es ese sistema de servidor, que gestionamos nosotros por ti, con las cuatro
        tareas repartidas así.
      </p>
      <p>
        <strong>La fuente vive en nuestras máquinas, no en las tuyas.</strong>{" "}
        En Pro subes tu música (3&nbsp;GB por emisora, entre 30 y 35 horas
        aproximadamente) y AutoDJ la reproduce las 24 horas, con tus cuñas e
        identificadores intercalados según la programación que elijas. A tu
        portátil solo le queda hacer de micrófono, y solo mientras estás en
        vivo. Ciérralo y la emisora sigue sonando.
      </p>
      <p>
        <strong>El hueco al salir en vivo ha desaparecido.</strong>{" "}
        Tu entrada en vivo y AutoDJ alimentan la misma cadena, así que al salir
        en vivo entras al instante y, al terminar, la música retoma
        directamente: los oyentes siguen conectados en los dos cambios. El
        mismo mecanismo te cubre si se te cae internet a mitad de programa: la
        audiencia oye que la emisora sigue en lugar de silencio, y tú vuelves
        cuando recuperas la conexión.
      </p>
      <p>
        <strong>La codificación se resuelve emitas desde donde emitas.</strong>{" "}
        En el navegador se hace por ti: abres el estudio, permites el
        micrófono y ya estás al aire. En Pro, tu emisora también acepta la
        conexión de codificador estándar que usan apps como BUTT y Mixxx, así
        que un montaje de escritorio se conecta a la misma emisora.
      </p>
      <p>
        <strong>Las copias salen de nuestro ancho de banda.</strong>{" "}
        La economía de una copia por oyente no desaparece: pasa a ser nuestra,
        y ese es justo el motivo de que los planes tengan un tope de oyentes:
        100 a la vez en Free y 1000 en Pro. Es la forma honesta del coste, no
        un muro de pago arbitrario.
      </p>
      <p>
        <strong>El enlace es permanente.</strong>{" "}
        La página del reproductor de tu emisora muestra qué está sonando y
        cuánta gente está escuchando, y la dirección nunca cambia: ni cuando
        cambia la IP de tu casa, ni entre programas, ni con la emisora apagada.
        Quien llegue mientras estás callado puede pedir que le avisemos por
        email la próxima vez que salgas en vivo, así que hasta las horas
        muertas te traen oyentes.
      </p>
      <p>
        Y los dos fallos de los que nadie te avisa están vigilados. Los
        archivos que subes se analizan para medir su volumen y detectar
        silencios al principio y al final, y ambas cosas se corrigen al
        reproducirlos, así que el ripeo de 2004 y el máster moderno suenan al
        mismo nivel. Una emisora que está al aire produciendo silencio real
        (nadie en vivo, nada en cola) se apaga sola en un par de minutos en
        lugar de emitir nada toda la noche.
      </p>

      <h2>Por qué merece la pena saber esto</h2>
      <p>
        No necesitas nada de esto para tener una emisora en GoCast; de eso se
        trata, en realidad. Pero entender cómo funciona la máquina hace que
        todo el mercado se lea con claridad: por qué todas las plataformas
        tienen límites de oyentes, qué compra de verdad un plan de $59 frente a
        uno de $20, por qué alojarlo tú es más barato sobre el papel y más caro
        en tardes, y qué pasa realmente en los dos segundos entre pulsar
        &ldquo;go live&rdquo; y oír tu propia voz en la página del reproductor.
      </p>
      <p>
        Si después de esto te apetece montar la emisora y no el servidor,
        empieza por nuestra{" "}
        <Link href="/es/blog/how-to-start-an-internet-radio-station-2026">
          guía para empezar una radio por internet
        </Link>
        , y mira{" "}
        <Link href="/es/blog/keep-your-radio-station-on-air-24-7">
          cómo se mantienen las emisoras al aire 24/7
        </Link>{" "}
        para ver cómo es en la práctica la mitad que nunca se apaga. El plan
        gratuito no pide tarjeta ni servidor: un nombre, un micrófono, y la
        fuente eres tú.
      </p>

      <h2>Preguntas frecuentes</h2>

      <h3>¿Mi ordenador tiene que estar encendido para que suene mi emisora?</h3>
      <p>
        Solo en la versión del portátil en el rincón. En GoCast la fuente
        funciona en nuestros servidores: en Pro, la música que subes suena las
        24 horas tengas el ordenador encendido o no, y en el plan gratuito tu
        ordenador solo importa mientras estás en vivo.
      </p>

      <h3>¿Qué son Icecast, Shoutcast y Liquidsoap?</h3>
      <p>
        Las piezas clásicas de la parte de servidor. Icecast y Shoutcast son
        servidores de streaming: reciben un stream codificado y sirven una
        copia a cada oyente. Liquidsoap es un motor de emisión: reproduce la
        biblioteca y cambia entre la música y el directo. Las plataformas
        alojadas gestionan este tipo de software por ti para que nunca tengas
        que tocarlo.
      </p>

      <h3>¿Cómo reciben los oyentes el stream?</h3>
      <p>
        El reproductor de cada oyente abre una conexión a la URL de la emisora
        y recibe su propia copia continua del audio. Por eso el ancho de banda
        de una radio crece con la audiencia: cien oyentes son cien copias
        simultáneas, unos 13 Mbps a 128 kbps.
      </p>

      <h3>¿Por qué todas las plataformas de radio tienen un límite de oyentes?</h3>
      <p>
        Porque cada oyente es una copia completa del stream que sale del ancho
        de banda de la plataforma, cada minuto de cada hora. Los límites son la
        estructura de costes a la vista: en GoCast, 100 oyentes a la vez en
        Free y 1000 en Pro.
      </p>

      <h3>¿Puedo alojar yo mismo una emisora?</h3>
      <p>
        Sí: un VPS con AzuraCast es el camino habitual, por entre $5 y $15 al
        mes más tu tiempo, y es una buena lección de cómo funciona la máquina.
        Deja de ser barato en cuanto cuentas las tardes, y en cuanto tu
        audiencia supera el tráfico que incluye el servidor.
      </p>
    </>
  )
}
