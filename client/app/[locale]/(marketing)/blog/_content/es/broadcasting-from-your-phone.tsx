import Link from "next/link"
import type { ArticleTranslation } from "../articles"

export const meta = {
  title: "Emitir radio desde el móvil: qué funciona y qué lo corta",
  description:
    "Puedes salir en vivo desde el navegador del móvil, y el estudio mantiene la pantalla encendida mientras lo haces. Lo que no puede es seguir emitiendo cuando el móvil lo manda a segundo plano. Cada situación, lo que oyen tus oyentes, una lista para un programa sin cortes y la app que estamos creando para resolverlo.",
  metaDescription:
    "Salir en vivo desde el navegador del móvil: qué te mantiene al aire, qué corta la emisión (bloquear, cambiar de app, llamadas) y qué oyen tus oyentes.",
  readingTime: "~6 minutos",
  faqs: [
    {
      question: "¿Puedo emitir desde el móvil con la pantalla apagada?",
      answer:
        "No. Al bloquear el móvil se pausa el navegador, y un navegador en pausa no puede enviar audio. Mientras estás en vivo, el estudio de GoCast mantiene la pantalla encendida para que no se bloquee sola.",
    },
    {
      question: "¿Por qué se me sigue atenuando la pantalla mientras estoy en vivo?",
      answer:
        "Tu móvil ha rechazado la petición de mantener la pantalla encendida, normalmente porque tienes activado el ahorro de batería o el modo de bajo consumo, o porque el navegador es demasiado antiguo para admitirlo. Desactiva el ahorro de batería o pon el tiempo de espera de la pantalla en “nunca” durante el programa.",
    },
    {
      question: "¿Puedo mirar otra app mientras emito desde el móvil?",
      answer:
        "No sin que se corte la emisión. Si vuelves en menos de dos minutos, el estudio se reconecta al momento, pero tus oyentes habrán oído un hueco, o la música de tu AutoDJ si tienes Pro.",
    },
    {
      question: "¿Qué pasa si me llaman en mitad del programa?",
      answer:
        "La llamada se queda con el micrófono y la emisión se corta. Cuelga y vuelve al estudio en menos de dos minutos y estarás otra vez al aire. Activa No molestar antes de empezar para que no entren llamadas.",
    },
    {
      question: "¿Hay una app de GoCast para emitir desde el móvil?",
      answer:
        "La estamos creando ahora, para iPhone y Android. Sigue emitiendo cuando cambias de app o bloqueas la pantalla, algo que una pestaña del navegador no puede hacer. Hasta que salga, emite desde el navegador y mantén el estudio en pantalla.",
    },
    {
      question: "¿Emitir desde el móvil funciona tanto en iPhone como en Android?",
      answer:
        "Sí, con la misma regla en los dos: mantén el estudio en pantalla. Algunos móviles Android mantienen una pestaña en segundo plano un poco más de tiempo, pero no de forma lo bastante fiable como para planificar un programa contando con ello.",
    },
  ],
} satisfies Omit<ArticleTranslation, "Body">

export default function Body() {
  return (
    <>
      <p>
        Puedes salir en vivo en GoCast desde el móvil. Abre tu emisora en el
        navegador, pulsa Go Live y estarás al aire con el mismo micrófono, la
        misma cola y el mismo pulsar para hablar que en el estudio del portátil.
        Para un programa corto, una conexión desde un sitio donde no tienes
        portátil o una prueba antes del programa de verdad, funciona bien.
      </p>
      <p>
        Funciona mientras el estudio siga en pantalla. Los móviles están hechos
        para ahorrar batería y aparcan todo lo que no estás mirando, quieras o
        no. Este artículo explica exactamente dónde está ese límite: qué hacemos
        para mantenerte al aire, qué hace que la emisión se corte y qué oyen tus
        oyentes cuando pasa.
      </p>

      <h2>La única regla</h2>
      <p>
        <strong>Mantén el estudio en primer plano, con la pantalla encendida.</strong>{" "}
        Mientras la pestaña sea lo que tienes en pantalla, tu móvil emite igual
        que un portátil. En cuanto deja de serlo, ya sea porque cambiaste de app,
        bloqueaste el móvil o dejaste que la pantalla se apagara, el navegador
        pausa la página, y una página en pausa no puede enviar audio.
      </p>
      <p>
        No es algo que hayamos elegido nosotros, ni algo que una página web pueda
        saltarse. Tanto iOS como Android deciden qué puede hacer una pestaña del
        navegador en segundo plano, y mantener un micrófono abierto y emitiendo
        no está en la lista. Cualquier servicio que emita desde un navegador
        móvil está sujeto a la misma regla. Una app no lo está, y por eso
        estamos creando una. Te contamos más{" "}
        <a href="#the-gocast-app">al final</a>.
      </p>

      <h2>Lo que hacemos para mantenerte al aire</h2>

      <h3>La pantalla no se apaga</h3>
      <p>
        En cuanto estás en vivo, el estudio le pide a tu móvil que mantenga la
        pantalla encendida. Puedes dejar el móvil en un soporte, hablar una hora
        sin tocarlo y no se atenuará ni se bloqueará a mitad de frase. Cuando
        terminas la emisión, la pantalla vuelve a su tiempo de espera normal.
      </p>
      <p>
        Esto funciona en las versiones actuales de Safari, Chrome, Firefox y la
        mayoría de navegadores basados en ellos. Hay dos casos en los que el
        móvil puede decir que no:
      </p>
      <ul>
        <li>
          <strong>Tienes activado el ahorro de batería o el modo de bajo consumo.</strong>{" "}
          Algunos móviles se niegan a mantener la pantalla encendida mientras
          ahorran energía. El estudio no puede avisarte de que se ha rechazado;
          la pantalla simplemente se atenúa cuando le toca.
        </li>
        <li>
          <strong>Un navegador antiguo.</strong>{" "}Si tu navegador no admite
          mantener la pantalla encendida, pasa lo mismo.
        </li>
      </ul>
      <p>
        En los dos casos la solución es la misma: desactiva el ahorro de batería
        durante el programa, o pon el tiempo de espera de la pantalla en
        “nunca” antes de empezar.
      </p>

      <h3>Aguanta si se cae la conexión</h3>
      <p>
        Si se te cae la conexión en mitad del programa, por una zona sin wifi,
        un ascensor o un tren que entra en un túnel, el estudio no se rinde. Tu
        micrófono, tu cola y el punto de la canción que está sonando se quedan
        exactamente donde estaban, y el estudio sigue intentando reconectar
        durante un máximo de dos minutos. Cuando lo consigue, retomas a mitad de
        frase sin tener que volver a configurar nada.
      </p>

      <h3>Al volver, se reconecta al momento</h3>
      <p>
        Las pestañas en segundo plano tienen los temporizadores frenados a más o
        menos una vez por minuto, así que un estudio que espera entre intentos de
        reconexión podría quedarse sin hacer nada mucho después de que hayas
        vuelto. No es el caso: en cuanto el estudio vuelve a estar en pantalla lo
        intenta de inmediato, y vuelve a pedir que la pantalla no se apague,
        porque el móvil soltó esa petición cuando te fuiste.
      </p>

      <h3>Pulsar para hablar se suelta cuando sales</h3>
      <p>
        Si estás manteniendo pulsado el botón para hablar y el estudio pierde el
        foco (tocas una notificación, bajas el centro de control, cambias de
        app), el micrófono se cierra y la música vuelve a subir. Nadie se queda
        escuchando el interior de tu bolsillo. Si habías bloqueado el micro
        abierto, sigue bloqueado; para eso sirve bloquearlo.
      </p>

      <h2>Cada situación y lo que pasa</h2>
      <table>
        <thead>
          <tr>
            <th>Lo que haces</th>
            <th>Lo que pasa</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Dejas el estudio abierto y sueltas el móvil</td>
            <td>Sigue emitiendo. La pantalla se mantiene encendida.</td>
          </tr>
          <tr>
            <td>Tienes el ahorro de batería activado y la pantalla agota su tiempo de espera</td>
            <td>La pantalla se atenúa y luego se bloquea. Cuando se bloquea, la emisión se corta.</td>
          </tr>
          <tr>
            <td>Pulsas el botón de encendido para bloquear el móvil</td>
            <td>La emisión se corta.</td>
          </tr>
          <tr>
            <td>Vuelves a la pantalla de inicio o cambias a otra app</td>
            <td>La emisión se corta.</td>
          </tr>
          <tr>
            <td>Cambias a otra pestaña del mismo navegador</td>
            <td>La emisión se corta. Para el móvil, una pestaña oculta es lo mismo que una app cerrada.</td>
          </tr>
          <tr>
            <td>Bajas las notificaciones o el centro de control y luego lo cierras</td>
            <td>Normalmente sigue. Pulsar para hablar se suelta, así que vuelve a mantenerlo.</td>
          </tr>
          <tr>
            <td>Contestas una llamada</td>
            <td>La llamada se queda con el micrófono y la emisión se corta.</td>
          </tr>
          <tr>
            <td>Pierdes la cobertura un momento</td>
            <td>El estudio se reconecta solo en menos de dos minutos, siempre que siga en pantalla.</td>
          </tr>
          <tr>
            <td>Vuelves al estudio en menos de dos minutos</td>
            <td>Se reconecta al momento y sigues donde lo dejaste.</td>
          </tr>
          <tr>
            <td>Vuelves después de más tiempo</td>
            <td>La emisión ha terminado. Vuelve a salir en vivo; el estudio te ofrece retomar tu cola donde la dejaste.</td>
          </tr>
        </tbody>
      </table>
      <p>
        En algunos móviles Android la emisión puede seguir un rato después de
        cambiar de app. No cuentes con ello. Depende del móvil, del navegador y
        de cuánta memoria quede libre, y el mismo móvil puede comportarse de
        forma distinta de un día para otro.
      </p>

      <h2>Lo que oyen tus oyentes</h2>
      <p>
        Cuando el estudio deja de enviar audio, tus oyentes oyen unos segundos
        más de lo que ya iba de camino hacia ellos, y a partir de ahí depende de
        tu emisora:
      </p>
      <ul>
        <li>
          <strong>Con AutoDJ (Pro).</strong>{" "}Tu música entra a los pocos
          segundos y tus oyentes siguen conectados. Cuando vuelves y te
          reconectas, retomas el control. Para quien escucha, suena como si
          hubieras dado paso a una canción.
        </li>
        <li>
          <strong>Sin AutoDJ.</strong>{" "}Oyen silencio. Si no has vuelto en
          unos dos minutos y medio, la emisora se apaga sola y tendrás que volver
          a salir en vivo para encenderla.
        </li>
      </ul>
      <p>
        Ese es el mejor argumento para tener AutoDJ en el móvil. No impide que
        el móvil pause el estudio, pero hace que una llamada perdida te cueste
        una canción y no tu audiencia.
      </p>

      <h2>Cuando el audio se calla pero sigues conectado</h2>
      <p>
        Hay un caso más que conviene conocer, sobre todo en iPhone. Después de
        una interrupción, como una llamada, una alarma o un vídeo que se
        reproduce en otra app, el móvil puede volver con el audio del estudio en
        pausa. Sigues apareciendo como conectado, pero estás enviando silencio.
        El estudio lo detecta y te avisa, y el siguiente toque en cualquier
        parte del estudio vuelve a activar el audio.
      </p>

      <h2>Lista antes de salir en vivo desde el móvil</h2>
      <ol>
        <li>
          <strong>Enchúfalo.</strong>{" "}Una pantalla encendida durante una hora,
          con el micrófono y la red a pleno rendimiento, gasta mucha batería, y
          un móvil que entra en ahorro de batería a mitad de programa puede dejar
          de mantener la pantalla encendida.
        </li>
        <li>
          <strong>Activa No molestar.</strong>{" "}Así las llamadas y las
          notificaciones no te sacan del estudio. Comprueba que silencia las
          llamadas, no solo las notificaciones.
        </li>
        <li>
          <strong>Desactiva el ahorro de batería o el modo de bajo consumo</strong>{" "}
          mientras dure el programa, o pon el tiempo de espera de la pantalla en
          “nunca” como plan B.
        </li>
        <li>
          <strong>Usa wifi si puedes.</strong>{" "}El estudio aguanta cortes
          breves, pero con una conexión estable no te hará falta.
        </li>
        <li>
          <strong>Usa auriculares</strong>{" "}si pones música desde la cola, para
          que el micrófono capte tu voz y no el altavoz.
        </li>
        <li>
          <strong>Ten a mano todo lo que necesites antes de empezar.</strong>{" "}
          Notas, una escaleta, la lista de canciones: llévalas en papel o en otro
          dispositivo. Cualquier app que mires en mitad del programa pausa la
          emisión.
        </li>
      </ol>

      <h2>Cuándo usar otra cosa</h2>
      <p>
        Un móvil va bien para un programa corto al que puedas dedicar toda tu
        atención. Para algo largo, o algo en lo que tengas que leer o buscar
        cosas mientras emites, un portátil es la opción más segura. El navegador
        de un portátil sigue emitiendo aunque el estudio no sea la ventana que
        tienes delante, siempre que no cierres la pestaña ni suspendas el
        portátil. La guía{" "}
        <Link href="/es/help/go-live-from-your-browser">
          salir en vivo desde el navegador
        </Link>{" "}
        explica la parte del portátil.
      </p>
      <p>
        Con Pro también puedes emitir desde apps de escritorio como BUTT o
        Mixxx, que no dependen para nada de una pestaña del navegador.
      </p>

      <h2 id="the-gocast-app">Ya llega una app de GoCast</h2>
      <p>
        Todo lo anterior es un límite de las pestañas del navegador, no de los
        móviles. A una app se le permite mantener el micrófono abierto y el audio
        en marcha cuando no está en pantalla, así que estamos creando una para
        iPhone y Android.
      </p>
      <p>
        Con la app puedes pasar a tus notas en mitad del programa, bloquear la
        pantalla y guardarte el móvil en el bolsillo, o dejarlo en un soporte sin
        preocuparte de que la pantalla se apague. Tu emisión sigue durante todo
        eso. Es la misma emisora, el mismo micrófono y la misma cola, y el mismo
        pulsar para hablar, sin la regla de mantener la pestaña en pantalla.
      </p>
      <p>
        La anunciaremos aquí cuando esté lista. Mientras tanto, el navegador del
        móvil sirve para un programa al que puedas dedicar toda tu atención, y la
        lista de arriba es la forma de sacarlo adelante sin cortes.
      </p>

      <h2>Preguntas frecuentes</h2>

      <h3>¿Puedo emitir desde el móvil con la pantalla apagada?</h3>
      <p>
        No. Al bloquear el móvil se pausa el navegador, y un navegador en pausa
        no puede enviar audio. Mientras estás en vivo, el estudio mantiene la
        pantalla encendida para que no se bloquee sola.
      </p>

      <h3>¿Por qué se me sigue atenuando la pantalla mientras estoy en vivo?</h3>
      <p>
        Tu móvil ha rechazado la petición de mantener la pantalla encendida,
        normalmente porque tienes activado el ahorro de batería o el modo de bajo
        consumo, o porque el navegador es demasiado antiguo para admitirlo.
        Desactiva el ahorro de batería o pon el tiempo de espera de la pantalla
        en “nunca” durante el programa.
      </p>

      <h3>¿Puedo mirar otra app mientras emito?</h3>
      <p>
        No sin que se corte la emisión. Si vuelves en menos de dos minutos, el
        estudio se reconecta al momento, pero tus oyentes habrán oído un hueco,
        o la música de tu AutoDJ si tienes Pro.
      </p>

      <h3>¿Qué pasa si me llaman en mitad del programa?</h3>
      <p>
        La llamada se queda con el micrófono y la emisión se corta. Cuelga y
        vuelve al estudio en menos de dos minutos y estarás otra vez al aire.
        Activa No molestar antes de empezar para que no entren llamadas.
      </p>

      <h3>¿Hay una app de GoCast para emitir desde el móvil?</h3>
      <p>
        La estamos creando ahora, para iPhone y Android. Sigue emitiendo cuando
        cambias de app o bloqueas la pantalla, algo que una pestaña del
        navegador no puede hacer. Hasta que salga, emite desde el navegador y
        mantén el estudio en pantalla.
      </p>

      <h3>¿Funciona tanto en iPhone como en Android?</h3>
      <p>
        Sí, con la misma regla en los dos: mantén el estudio en pantalla.
        Algunos móviles Android mantienen una pestaña en segundo plano un poco
        más de tiempo, pero no de forma lo bastante fiable como para planificar
        un programa contando con ello.
      </p>
    </>
  )
}
