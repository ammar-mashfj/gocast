import Link from "next/link"
import type { HelpTranslation } from "../articles"

export const meta = {
  title: "Nadie oye mi emisora",
  description:
    "Estás al aire, estás hablando y el reproductor está en silencio. Los cuatro puntos donde falla, en el orden en que conviene revisarlos.",
} satisfies Omit<HelpTranslation, "Body">

export default function Body() {
  return (
    <>
      <p>
        Estás al aire, estás hablando y el reproductor está en silencio. Repasa
        esta lista de arriba abajo: está ordenada según lo a menudo que cada
        punto resulta ser la respuesta.
      </p>

      <h2>1. Dale quince segundos</h2>
      <p>
        Hay un margen de unos catorce segundos entre tu micrófono y los
        altavoces de un oyente. Si abriste el reproductor y no oíste nada al
        instante, es lo normal. Espera y luego juzga.
      </p>
      <p>
        Ese mismo margen es la razón por la que no deberías escuchar tu propia
        emisora en otra pestaña mientras emites. Te oirás con catorce segundos
        de retraso, lo que es imposible de usar, y es fácil confundirlo con un
        fallo.
      </p>

      <h2>2. ¿Se mueve el medidor del micro?</h2>
      <p>
        En el estudio, habla y mira el medidor. Si no se mueve, no está
        entrando audio en la emisión y nada más abajo en la cadena puede
        arreglarlo.
      </p>
      <p>
        Casi siempre es que el navegador usa la entrada equivocada: el
        micrófono integrado cuando querías tu interfaz, o unos auriculares
        conectados pero sin seleccionar. Revisa el permiso de micrófono de tu
        navegador para el sitio y qué dispositivo tiene elegido, y luego
        recarga el estudio.
      </p>

      <h2>3. Mira Audio lost, no el medidor de nivel</h2>
      <p>
        La cifra <strong>Audio lost</strong>{" "}del estudio muestra cuánto audio
        nunca <em>salió</em>{" "}de tu ordenador. Es el dato que importa, porque un medidor de nivel
        sigue moviéndose tan tranquilo con una conexión completamente muerta:
        está antes del punto donde falla.
      </p>
      <p>
        Si el tiempo perdido no para de subir, el problema es tu subida. Cierra
        todo lo demás que la esté usando y, si puedes, usa un cable en lugar de
        wifi.
      </p>

      <h2>4. ¿El estado dice “Not heard”?</h2>
      <p>
        Entonces no eres tú. Ese estado significa que tu emisora está
        funcionando y produciendo audio, pero no les llega a los oyentes: es un
        fallo de nuestro lado. Normalmente se arregla solo en un minuto o dos.
        Si no, escribe a <a href="mailto:hello@gocast.fm">hello@gocast.fm</a>{" "}
        con el nombre de tu emisora y más o menos cuándo empezó, y no te
        molestes en rehacer nada mientras tanto.
      </p>

      <h2>¿Sigue sin oírse?</h2>
      <p>
        Dos comprobaciones rápidas antes de escribirnos. Abre tu{" "}
        <Link href="/es/help/your-player-page">página del reproductor</Link>{" "}en
        un móvil, con datos móviles y no con tu wifi: así descartas de una vez
        tu propia red y tu propio navegador. Y comprueba que la emisora está de
        verdad al aire y no muestra{" "}
        <Link href="/es/help/turning-your-station-on-and-off">Off air</Link>, algo
        fácil de pasar por alto cuando miras un estudio que parece vivo.
      </p>
    </>
  )
}
