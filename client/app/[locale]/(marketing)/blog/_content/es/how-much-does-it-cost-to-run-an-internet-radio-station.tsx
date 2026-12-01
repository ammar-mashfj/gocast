import Link from "next/link"
import type { ArticleTranslation } from "../articles"

export const meta = {
  title: "Cuánto cuesta de verdad tener una radio por internet",
  description:
    "Cifras reales de plataforma, licencias de música, ancho de banda y equipo, y por qué la cuota de la plataforma es lo que menos pesa en la factura.",
  readingTime: "~9 minutos",
  faqs: [
    {
      question: "¿Puedo tener una radio por internet gratis?",
      answer:
        "Sí. Con una plataforma gratuita, contenido hablado o música libre de derechos y el micrófono de tu portátil tienes una emisora de verdad sin gastar nada. El plan gratuito de GoCast no pide tarjeta, nunca caduca y admite hasta 100 oyentes a la vez.",
    },
    {
      question: "¿Cuánto cuestan las licencias de música para una radio por internet?",
      answer:
        "Nada si emites contenido hablado o música libre de derechos y Creative Commons. Poner discos comerciales significa pagar a las entidades de gestión (SoundExchange, ASCAP y BMI en EE. UU., y sus equivalentes en otros países), y lo que pagas depende de tu país, del tamaño de tu audiencia y de cuánta música pones. Algunas plataformas, como Live365 por unos $59/mes, incluyen las licencias de EE. UU. en la cuota.",
    },
    {
      question: "¿Cuánto ancho de banda consume una radio por internet?",
      answer:
        "Unos 58 MB por oyente y hora a 128 kbps. Diez oyentes dos horas al día son unos 35 GB al mes; cien oyentes las 24 horas, unos 4 TB. Emitir a 64–96 kbps lo reduce más o menos a la mitad, algo que compensa de sobra con contenido hablado.",
    },
    {
      question: "¿Sale más barato alojar tú mismo una radio por internet?",
      answer:
        "Sobre el papel, sí: entre $5 y $15 al mes por un VPS con algo como AzuraCast. Deja de ser más barato en cuanto cuentas el tiempo de montarlo y mantenerlo, y en cuanto tu audiencia supera el tráfico que incluye el servidor.",
    },
    {
      question: "¿Cuánto cuesta empezar una radio el primer día?",
      answer:
        "Nada, y debería ser nada. Empieza en una plataforma gratuita, emite durante ocho semanas y después decide qué merece la pena pagar.",
    },
  ],
} satisfies Omit<ArticleTranslation, "Body">

export default function Body() {
  return (
    <>
      <p>
        La respuesta sincera es que puedes tener una radio por internet sin
        gastar nada, y casi todo el mundo debería empezar así. La pregunta
        interesante es qué pasa después, porque los gastos que acaban
        apareciendo casi nunca son los que la gente tenía previstos.
      </p>
      <p>
        Casi todos los que se hacen esta pregunta se preocupan por la cuota de
        la plataforma. En la práctica, es lo que menos pesa en la factura. Lo
        que de verdad cuesta dinero son dos cosas: las licencias de música, si
        pones discos comerciales, y el ancho de banda, cuando empieza a haber
        gente escuchando de verdad. Aquí tienes cifras reales de ambas.
      </p>

      <h2>La respuesta corta</h2>
      <table>
        <thead>
          <tr>
            <th>Si estás&hellip;</th>
            <th>Coste mensual</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Empezando, con contenido hablado o música libre de derechos y poca audiencia</td>
            <td>$0</td>
          </tr>
          <tr>
            <td>Llevando una emisora de verdad con música sonando las 24 horas</td>
            <td>$5&ndash;30</td>
          </tr>
          <tr>
            <td>Poniendo música comercial con sus licencias en regla</td>
            <td>$60&ndash;150+</td>
          </tr>
          <tr>
            <td>Alojándolo todo tú en tu propio servidor</td>
            <td>$5&ndash;15, más tu tiempo</td>
          </tr>
        </tbody>
      </table>
      <p>
        El salto de la primera fila a la tercera no lo provoca el software. Lo
        provoca la música.
      </p>

      <h2>Lo que cuesta la plataforma</h2>
      <p>
        Es lo que más se compara, y es donde menos dinero hay en juego.
      </p>
      <table>
        <thead>
          <tr>
            <th>Opción</th>
            <th>Coste</th>
            <th>Qué estás pagando</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>GoCast Free</td>
            <td>$0</td>
            <td>Emisión en vivo, 100 oyentes, página del reproductor</td>
          </tr>
          <tr>
            <td>GoCast Pro</td>
            <td>$20/mes</td>
            <td>Música que suena 24/7, 1000 oyentes</td>
          </tr>
          <tr>
            <td>AzuraCast en tu propio servidor</td>
            <td>$5&ndash;15/mes</td>
            <td>Todo, si estás dispuesto a gestionarlo tú</td>
          </tr>
          <tr>
            <td>Radio.co</td>
            <td>$29&ndash;99/mes</td>
            <td>Alojamiento gestionado, programación, soporte</td>
          </tr>
          <tr>
            <td>Live365</td>
            <td>$59+/mes</td>
            <td>Alojamiento con las licencias de música de EE. UU. incluidas</td>
          </tr>
        </tbody>
      </table>
      <p>
        Dos de esos precios incluyen algo que los demás no. Live365 es caro
        porque la cuota cubre tus licencias de EE. UU., que de otro modo
        tendrías que gestionar y pagar aparte; así que compararlo directamente
        con una plataforma de $20 es comparar cosas distintas. Y un servidor de
        $5 solo cuesta $5 si tu tiempo no vale nada: cuenta con una tarde para
        montarlo y con una hora aquí y otra allá para siempre.
      </p>
      <p>
        Si todavía no has emitido, no pagues nada. Nuestra{" "}
        <Link href="/es/blog/how-to-start-an-internet-radio-station-2026">
          guía para empezar una emisora
        </Link>{" "}
        repasa las opciones gratuitas en detalle. La mayoría de las emisoras
        que fracasan lo hacen el primer mes, y una suscripción no cambia eso.
      </p>

      <h2>Licencias de música: el gasto del que nadie te avisa</h2>
      <p>
        Este es el gordo, y se divide limpiamente en tres.
      </p>
      <p>
        <strong>El contenido hablado es gratis.</strong>{" "}
        Pódcasts, sermones, narraciones deportivas, entrevistas, radio
        comunitaria sin discos: no se aplica ninguna licencia de música. Si es
        tu caso, tus gastos se quedan en el alojamiento y esta sección no te
        afecta.
      </p>
      <p>
        <strong>La música libre de derechos y Creative Commons es gratis.</strong>{" "}
        Free Music Archive, Mixkit, Chosic y ccMixter tienen catálogos enormes
        que puedes emitir, y muchos artistas independientes publican con
        licencias que lo permiten citando la autoría. La calidad hoy es buena
        de verdad. Así es como la mayoría de las emisoras pequeñas se ahorran
        el problema por completo.
      </p>
      <p>
        <strong>La música comercial es donde se va el dinero.</strong>{" "}
        Poner éxitos de las listas significa pagar a las entidades de gestión:
        SoundExchange, ASCAP y BMI en EE. UU., y sus equivalentes en otros
        países. Lo que pagas depende de tu país, del tamaño de tu audiencia y
        de cuántas canciones pones, así que quien te dé una cifra única se la
        está inventando. A escala de afición, calcula unas decenas al mes y
        cuenta con que suba al crecer tu número de oyentes. Y consulta las
        entidades de tu propio país en vez de dar por hecho que se aplican las
        reglas de EE. UU.
      </p>
      <p>
        La conclusión práctica: si quieres poner música comercial desde el
        primer día, una plataforma que incluya las licencias suele salir más
        barata que montarlo tú, incluso a $59 al mes. Si puedes construir tu
        emisora con música libre de derechos o contenido hablado, te saltas
        el mayor gasto de la radio por internet.
      </p>

      <h2>Ancho de banda: el gasto que crece contigo</h2>
      <p>
        Cada oyente es una copia aparte de tu stream saliendo por internet. Esa
        es toda la economía del alojamiento de radio en una frase, y es el
        motivo de que todos los planes gratuitos tengan un límite de oyentes.
      </p>
      <p>
        A los 128 kbps habituales, un oyente consume unos 58&nbsp;MB por hora.
        Así que:
      </p>
      <table>
        <thead>
          <tr>
            <th>Emisora</th>
            <th>Datos al mes</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>10 oyentes, 2 horas al día</td>
            <td>~35&nbsp;GB</td>
          </tr>
          <tr>
            <td>50 oyentes, 4 horas al día</td>
            <td>~350&nbsp;GB</td>
          </tr>
          <tr>
            <td>100 oyentes, las 24 horas</td>
            <td>~4&nbsp;TB</td>
          </tr>
          <tr>
            <td>500 oyentes, las 24 horas</td>
            <td>~20&nbsp;TB</td>
          </tr>
        </tbody>
      </table>
      <p>
        Un VPS típico de $10 incluye uno o dos terabytes al mes. Vuelve a mirar
        la tabla y verás dónde deja de ser barato alojarlo tú: no es el
        servidor, es el tráfico. Una emisora que triunfa es una emisora cuya
        factura de alojamiento crece, en cualquier plataforma, también en la
        nuestra.
      </p>
      <p>
        Puedes reducirlo más o menos a la mitad emitiendo a 64&ndash;96 kbps en
        vez de 128. Con contenido hablado compensa de sobra: la mayoría de los
        oyentes no notará la diferencia en la voz. Para música, casi todas las
        emisoras se quedan en 128.
      </p>

      <h2>Equipo: menos de lo que crees</h2>
      <p>
        Necesitas un ordenador, una conexión a internet con aproximadamente
        1 Mbps de subida y un micrófono. El micrófono integrado de tu portátil
        sirve para tus primeras emisiones, y un micrófono de condensador USB de
        $40 te bastará durante mucho tiempo después.
      </p>
      <p>
        Mesas de mezclas, interfaces de audio, espuma acústica y micrófonos de
        calidad profesional son mejoras reales, y ninguna te conseguirá un solo
        oyente. Compra equipo cuando tu audiencia te dé un motivo, no antes.
      </p>

      <h2>Los gastos que la gente olvida</h2>
      <ul>
        <li>
          <strong>Un dominio</strong>{" "}
          &mdash; $10&ndash;15 al año si quieres tu propia dirección en lugar
          de un enlace en la de otro.
        </li>
        <li>
          <strong>Diseño gráfico</strong>{" "}
          &mdash; $0 si lo haces tú, $50&ndash;200 si encargas un logo y la
          imagen de la emisora. Merece la pena más adelante, no lo primero.
        </li>
        <li>
          <strong>Cambiar de plataforma</strong>{" "}
          &mdash; no cuesta dinero, pero sí mucha buena voluntad. Cada oyente
          tiene que volver a encontrarte. Elegir algo en lo que puedas crecer
          sale más barato que elegir lo más barato ahora.
        </li>
        <li>
          <strong>Tu tiempo</strong>{" "}
          &mdash; el mayor gasto de la radio por internet con diferencia, y el
          que nadie apunta en una hoja de cálculo. Un programa semanal de dos
          horas son unas quince horas al mes si cuentas la preparación y la
          promoción.
        </li>
      </ul>

      <h2>Lo que cobramos y por qué</h2>
      <p>
        Ya que este artículo está en nuestra propia web, aquí va nuestra parte
        sin rodeos.
      </p>
      <p>
        GoCast es gratis para emitir en vivo, sin tarjeta y sin una prueba que
        se acabe: tu micrófono, música desde tu propio equipo, una página que
        puedes compartir y hasta cien personas escuchando a la vez. Para muchas
        emisoras, eso es todo lo que necesitan.
      </p>
      <p>
        Hay dos cosas que nos cuestan dinero de verdad, y son las dos que cobra
        Pro. Los oyentes consumen ancho de banda, y por eso todos los planes
        tienen un tope: el nuestro es de 100 en Free y 1000 en Pro. Y una
        emisora que suena las 24 horas usa una máquina las 24 horas, la esté
        escuchando alguien o no; por eso la emisión desatendida es lo que se
        paga, y no algo que podamos regalar a todo el mundo.
      </p>
      <p>
        Pro cuesta $20 al mes y lo contratas desde tu panel.{" "}
        <Link href="/es/blog/keep-your-radio-station-on-air-24-7">
          Qué hace exactamente Pro
        </Link>{" "}
        lo contamos aparte.
      </p>

      <h2>Tres presupuestos realistas</h2>
      <p>
        <strong>El aficionado &mdash; $0/mes.</strong>{" "}
        Plataforma gratuita, contenido hablado o música libre de derechos, el
        micrófono del portátil y un enlace que compartes tú. Aquí es donde todo el
        mundo debería empezar, y muchas emisoras nunca necesitan salir de aquí.
      </p>
      <p>
        <strong>La emisora comprometida &mdash; $20&ndash;35/mes.</strong>{" "}
        Plataforma de pago para que la emisora suene cuando no estás, tu propio
        dominio y un micrófono USB decente. Sigue sin haber gasto en licencias,
        porque la música es libre de derechos o el contenido es hablado.
      </p>
      <p>
        <strong>La emisora de música comercial &mdash; $60&ndash;150+/mes.</strong>{" "}
        Alojamiento más licencias en regla, que son la mayor parte de esa
        cifra. Merece la pena si tienes la audiencia que lo justifique, y sale
        caro descubrir que no la tienes.
      </p>
      <p>
        La trampa es empezar por el tercer presupuesto. Empieza gratis,
        descubre si te gusta emitir y si alguien aparece, y deja que los gastos
        lleguen cuando la emisora se los haya ganado.
      </p>

      <h2>Preguntas frecuentes</h2>

      <h3>¿Puedo tener una radio por internet gratis?</h3>
      <p>
        Sí. Con una plataforma gratuita, contenido hablado o música libre de
        derechos y el micrófono de tu portátil tienes una emisora de verdad sin
        ningún coste. El plan gratuito de GoCast no pide tarjeta, nunca caduca
        y admite hasta cien oyentes a la vez.
      </p>

      <h3>¿Por qué tengo que pagar licencias de música?</h3>
      <p>
        Porque emitir una grabación al público es un derecho distinto de tener
        una copia. Comprar el disco, o pagar una suscripción de streaming, no
        cubre ponerlo en una emisora. Los catálogos libres de derechos y
        Creative Commons existen precisamente para evitarlo, y es el camino que
        toman la mayoría de las emisoras pequeñas.
      </p>

      <h3>¿Cuánto ancho de banda consume una radio por internet?</h3>
      <p>
        Unos 58&nbsp;MB por oyente y hora a 128 kbps. Diez oyentes dos horas al
        día son unos 35&nbsp;GB al mes; cien oyentes las 24 horas, unos
        4&nbsp;TB. Emitir a 64&ndash;96 kbps lo reduce más o menos a la mitad,
        algo que compensa de sobra con contenido hablado.
      </p>

      <h3>¿Sale más barato alojarlo yo?</h3>
      <p>
        A pequeña escala, sobre el papel sí: entre $5 y $15 al mes por un
        servidor. Deja de ser más barato en cuanto cuentas el tiempo de
        montarlo y mantenerlo en marcha, y en cuanto tu audiencia supera el
        tráfico que incluye tu plan de servidor.
      </p>

      <h3>¿Cuánto cuesta empezar el primer día?</h3>
      <p>
        Nada, y debería ser nada. Regístrate en algún sitio gratuito, emite
        durante ocho semanas y después decide qué merece la pena pagar. Para
        entonces sabrás mucho más de lo que necesitas que lo que pueda contarte
        cualquier artículo.
      </p>
    </>
  )
}
