import Link from "next/link"
import type { HelpTranslation } from "../articles"

export const meta = {
  title: "Usar el estudio",
  description:
    "El medidor del micro, la cola de archivos, pulsar para hablar y el indicador del codificador que te dice si tu audio está saliendo de verdad.",
} satisfies Omit<HelpTranslation, "Body">

export default function Body() {
  return (
    <>
      <p>
        El estudio es una pequeña mesa de radio: un micrófono, una cola de
        archivos y un indicador que te dice si algo de eso está llegando a los
        oyentes.
      </p>

      <h2>El micrófono</h2>
      <p>
        El medidor que tiene al lado se mueve cuando llega sonido. Míralo antes
        de empezar: un medidor quieto significa que el navegador te ha dado el
        dispositivo de entrada equivocado, y es el motivo más habitual de que
        una primera emisión no suene.
      </p>

      <h2>La cola de archivos</h2>
      <p>
        Arrastra archivos de audio desde tu ordenador y suenan en orden. Puedes
        reordenarlos arrastrando, quitarlos y poner la cola en{" "}
        <strong>Repeat list</strong>{" "}o <strong>Repeat track</strong>. El
        estudio llama a esta cola tu <em>running order</em> (la escaleta), la
        palabra de radio para la lista de un programa.
      </p>
      <p>
        Estos archivos nunca salen de tu ordenador, salvo como el audio que se
        emite: no se sube nada, y nada de esto cuenta para tu almacenamiento de
        AutoDJ. Es una pila de discos al lado de la mesa, no una biblioteca.
      </p>
      <p>
        La escaleta se queda guardada en este navegador entre programas, junto
        con la canción que sonaba cuando saliste del aire. La página Go Live
        muestra lo que tienes pendiente y te deja elegir entre{" "}
        <strong>pick up</strong>{" "}(retomar esa canción donde se quedó) o{" "}
        <strong>start it over</strong>{" "}(empezarla desde el principio).
      </p>

      <h2>Pulsar para hablar</h2>
      <p>
        Mantenlo pulsado y tu micrófono sube mientras la música baja a una
        quinta parte de su volumen por debajo de ti. Suelta y la música vuelve.
        Así hablas sobre una base musical sin tocar dos faders, y es el control
        que más vale la pena aprender primero. En radio, a esa bajada de la
        música se le llama “ducking”.
      </p>
      <p>
        Para hablar más rato sin mantener nada pulsado, pulsa{" "}
        <strong>Keep mic open</strong>{" "}(o <kbd>L</kbd>). El micro se queda
        abierto hasta que pulses <strong>Close mic</strong>.
      </p>

      <h2>Escucha de control</h2>
      <p>
        La escucha de control te deja oír el bus de archivos por tus propios
        altavoces para saber qué está sonando. A propósito <em>no</em>{" "}incluye
        tu micrófono: devolver tu propia voz a tus altavoces es la forma de
        crear un acople, y el estudio no lo va a hacer por ti.
      </p>
      <p>
        Si quieres oírte, usa auriculares y la escucha que trae tu propio
        sistema operativo. Nunca altavoces.
      </p>

      <h2>Audio perdido</h2>
      <p>
        El indicador importante, y el que la gente ignora. Cuenta el audio que{" "}
        <em>de verdad ha salido de tu ordenador</em>, no lo que el mezclador
        cree que está haciendo. Un medidor de nivel sigue moviéndose tan
        tranquilo con una conexión muerta; este no.
      </p>
      <p>
        Muestra el tiempo perdido como una duración, por ejemplo “3.2 s”, porque
        ese es el número con el que puedes hacer algo. Un segundo o dos en un
        programa largo no es nada. Si los segundos se acumulan sin parar, tu
        subida va justa: cierra lo que más la esté usando y, para cualquier cosa
        importante, mejor cable que wifi.
      </p>

      <h2>En el móvil</h2>
      <p>
        Hay una versión del estudio pensada para pantallas estrechas, con el
        mismo micrófono, la misma cola y el mismo pulsar para hablar. La regla
        de{" "}
        <Link href="/es/help/go-live-from-your-browser">
          salir en vivo desde tu navegador
        </Link>{" "}
        sigue valiendo: mantén la pestaña en primer plano.
      </p>
    </>
  )
}
