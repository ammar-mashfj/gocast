import Link from "next/link"
import type { HelpTranslation } from "../articles"

export const meta = {
  title: "Mi codificador no se conecta",
  description:
    "BUTT, Mixxx o RadioDJ rechazan tu emisora: las cinco cosas que causan casi todos los casos.",
} satisfies Omit<HelpTranslation, "Body">

export default function Body() {
  return (
    <>
      <p>
        Cuando BUTT, Mixxx o RadioDJ no se conectan, casi siempre es por una de
        cinco cosas, y los mensajes de error se parecen tanto que no ayudan: la
        mayoría parecen una contraseña incorrecta.
      </p>

      <h2>1. El tipo está en Shoutcast</h2>
      <p>
        Tiene que ser <strong>Icecast 2</strong>. Son protocolos distintos, y un
        cliente Shoutcast falla contra tu emisora con un error que parece de
        autenticación aunque todos los valores que escribiste sean correctos.
        Es, con diferencia, la causa más común.
      </p>

      <h2>2. Hay un http:// en el campo del servidor</h2>
      <p>
        El campo del servidor quiere un nombre de host y nada más: sin{" "}
        <code>http://</code>, sin <code>https://</code>, sin barra final, sin
        ruta. Mixxx es especialmente estricto con esto, y pegar ahí una URL es
        la segunda causa más común.
      </p>

      <h2>3. La emisora está fuera del aire</h2>
      <p>
        A diferencia del estudio del navegador, un codificador no enciende tu
        emisora. Pulsa Start AutoDJ en el panel primero y luego conéctate.
      </p>
      <p>
        Hay una trampa relacionada: una emisora al aire sin nada conectado y
        sin nada sonando se apaga sola a los diez minutos. Si la encendiste, te
        fuiste a configurar el codificador y tardaste un rato, puede que se
        haya parado mientras tanto. Vuelve a encenderla y conéctate enseguida.
      </p>

      <h2>4. El punto de montaje tiene las barras mal</h2>
      <p>
        Usa el Mount exactamente como aparece en la página Go live, con la
        barra inicial (<code>/my-station</code>). BUTT también lo acepta sin la
        barra y la añade él mismo; un punto de montaje con dos barras, o con
        una errata en el nombre, se rechaza. Cópialo con su botón Copy en lugar
        de escribirlo.
      </p>

      <h2>5. Ya hay algo conectado</h2>
      <p>
        Una emisora acepta a una sola persona emitiendo a la vez. Si hay un
        estudio del navegador en vivo, o un codificador que sigue conectado de
        antes, una segunda conexión se rechaza. Mira desde dónde dice la página
        de la emisora que estás en vivo (nombra el programa cuando puede) y
        desconecta eso primero.
      </p>
      <p>
        Un codificador que se colgó en lugar de desconectarse bien puede
        ocupar el hueco un rato. Apagar la emisora y volver a encenderla lo
        libera.
      </p>

      <h2>Otras cosas que conviene descartar</h2>
      <ul>
        <li>
          <strong>El usuario es <code>source</code></strong>, no tu correo ni el
          nombre de tu emisora.
        </li>
        <li>
          <strong>Tu plan.</strong>{" "}Emitir con un codificador requiere Pro. En
          Free ni siquiera se ofrecen las credenciales: si Go live no tiene{" "}
          <strong>Use DJ software instead</strong>, es por eso. Mira{" "}
          <Link href="/es/help/free-and-pro">Free y Pro</Link>.
        </li>
        <li>
          <strong>Una clave renovada.</strong>{" "}Si pulsaste New key, todos los
          codificadores con la clave antigua dejan de funcionar hasta que pegues
          la nueva.
        </li>
        <li>
          <strong>Una red restrictiva.</strong>{" "}Algunas redes de oficina y de
          campus bloquean los puertos de streaming salientes. Prueba a
          conectarte por el móvil como test: si así conecta, es la red, no la
          configuración.
        </li>
      </ul>

      <p>
        ¿Sigues atascado? Escribe a{" "}
        <a href="mailto:hello@gocast.fm">hello@gocast.fm</a>{" "}con el programa,
        su versión y el texto exacto del error. Mira también{" "}
        <Link href="/es/help/broadcast-from-butt-or-mixxx">
          cómo emitir desde BUTT, Mixxx o RadioDJ
        </Link>
        .
      </p>
    </>
  )
}
