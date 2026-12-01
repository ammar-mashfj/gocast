import Link from "next/link"
import type { HelpTranslation } from "../articles"

export const meta = {
  title: "Sal en vivo desde tu navegador",
  description:
    "Emitir solo con un micrófono y una pestaña: el aviso de permisos, el relevo y lo único que te corta la emisión.",
} satisfies Omit<HelpTranslation, "Body">

export default function Body() {
  return (
    <>
      <p>
        Necesitas un navegador y un micrófono. Nada que instalar, nada que
        configurar, y funciona en el plan gratuito.
      </p>

      <h2>Salir al aire</h2>
      <ol>
        <li>
          Abre <strong>Studio</strong>{" "}en la barra lateral, o pulsa{" "}
          <strong>Go live now</strong>{" "}en el Overview de tu emisora. Desde
          esta página no sale nada al aire.
        </li>
        <li>
          Elige <strong>Mic + music</strong>{" "}o{" "}
          <strong>Music only</strong>, luego pulsa{" "}
          <strong>Check your mic</strong>, di algo y mira cómo se mueve el
          medidor.
        </li>
        <li>
          Tu navegador te pide acceso al micrófono. Di que sí: este aviso es
          todo el modelo de seguridad, y si lo descartas no puede funcionar
          nada.
        </li>
        <li>
          Añade a tu escaleta las canciones que quieras poner.
        </li>
        <li>
          Pulsa <strong>Go live</strong>. GoCast comprueba tu conexión, tu
          emisora, tu micro y el audio, y sales al aire en cuanto todo está
          bien; se abre el estudio. Si una comprobación falla, te dice por qué,
          y no ha salido nada.
        </li>
      </ol>
      <p>
        No necesitas encender la emisora antes. Salir en vivo lo hace en el
        mismo paso.
      </p>

      <h2>Vas unos catorce segundos por delante de tus oyentes</h2>
      <p>
        Entre tu micrófono y los altavoces de alguien hay un búfer, y no es
        pequeño: unos catorce segundos. Es normal en la radio por internet y es
        el precio de un stream que no se corta.
      </p>
      <p>
        Tiene dos consecuencias prácticas. No escuches tu propia emisora en
        otra pestaña mientras emites: te oirás con catorce segundos de retraso y
        es imposible hablar por encima. Y cuando atiendas una petición de un
        chat, quien la hace está reaccionando a algo que dijiste un cuarto de
        minuto antes.
      </p>

      <h2>Qué termina tu emisión</h2>
      <ul>
        <li>
          <strong>Cerrar la pestaña.</strong>{" "}Esta es la que tienes que
          saber. La emisión vive en la pestaña, así que cerrarla termina el
          programa.
        </li>
        <li>
          <strong>Recargar la página.</strong>{" "}Recargar termina la emisión
          igual. Vuelve a salir en vivo y tu cola sigue donde se quedó, en la
          misma canción.
        </li>
        <li>
          <strong>Un corte de wifi se supera.</strong>{" "}Una conexión caída se
          reconecta sola, y los oyentes siguen conectados mientras tanto.
        </li>
        <li>
          <strong>Seguir un enlace fuera del panel.</strong>{" "}Todo lo que te
          saque de la app se lleva la emisión consigo. Los enlaces de ayuda
          dentro del panel se abren en una pestaña nueva justo por eso; trata
          cualquier otro enlace igual y ábrelo con el botón central.
        </li>
      </ul>

      <h2>En el móvil</h2>
      <p>
        Funciona, con una regla: mantén la pestaña en primer plano. Los
        navegadores móviles frenan mucho las pestañas en segundo plano, y una
        pestaña frenada es una emisión que se entrecorta y se muere. No cambies
        de app en mitad del programa. Para algo de más de unos minutos, un
        portátil es la herramienta más segura.
      </p>

      <h2>Terminar</h2>
      <p>
        Para la emisión desde el estudio. Si tienes AutoDJ, la música entra
        donde le toca y tus oyentes siguen conectados durante el relevo: nadie
        tiene que volver a abrir el enlace. Sin AutoDJ, la emisora sale del aire
        poco después, porque ya no le queda nada que poner.
      </p>
      <p>
        En los dos casos hay una cola: los últimos diez segundos o así de lo que
        dijiste siguen viajando hacia los oyentes después de pulsar parar. No
        cierres el portátil de golpe sobre tu propia despedida.
      </p>
      <p>
        Siguiente:{" "}
        <Link href="/es/help/using-the-studio">qué hace realmente el estudio</Link>.
      </p>
    </>
  )
}
