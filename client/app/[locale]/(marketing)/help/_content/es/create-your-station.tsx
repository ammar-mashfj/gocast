import Link from "next/link"
import { ZoomableImage } from "@/components/content/ZoomableImage"
import type { HelpTranslation } from "../articles"

export const meta = {
  title: "Crea tu emisora",
  description:
    "Ponerle nombre, imagen y descripción, y cuál será la dirección de tu emisora.",
} satisfies Omit<HelpTranslation, "Body">

export default function Body() {
  return (
    <>
      <p>
        Una emisora es lo que sintonizan tus oyentes: un nombre, una imagen y
        una dirección propia. Todas las cuentas tienen una, en Free y en Pro.
      </p>

      <h2>Qué se te pide</h2>
      <ul>
        <li>
          <strong>Un nombre.</strong>{" "}Es lo que aparece en el reproductor, en
          la pestaña del navegador y en la vista previa cuando alguien pega tu
          enlace en un chat. Puedes cambiarlo más adelante.
        </li>
        <li>
          <strong>Un enlace.</strong>{" "}Se crea a partir del nombre (“Night
          Shift Radio” se convierte en <code>/station/night-shift-radio</code>)
          y se muestra mientras escribes, así que lo ves antes de crear la
          emisora. Si alguien ya tiene ese nombre, se le añade un número. No
          cambia nunca, aunque luego renombres la emisora, así que todos los
          enlaces que hayas compartido siguen funcionando.
        </li>
        <li>
          <strong>Un género, una imagen y una descripción.</strong>{" "}Todo es
          opcional al crearla, y todo merece la pena antes de compartir nada,
          porque es lo primero que ve un desconocido. La vista previa junto al
          formulario es lo que verá un oyente. Una frase que diga qué pones hace
          más que cualquier otro texto de la página.
        </li>
      </ul>

      <ZoomableImage
        src="/help/station-header.webp"
        alt="La cabecera de una emisora en su Overview: la imagen, el nombre Night Shift Radio, una etiqueta de género, cuándo empezó y cuándo estuvo en vivo por última vez, y los botones Copy player link, QR code &amp; embed y Open."
        width={1546}
        height={424}
      />

      <h2>Crearla no la enciende</h2>
      <p>
        Una emisora nueva está fuera del aire. No es un paso que alguien haya
        olvidado: una emisora solo ocupa un servidor de emisión mientras está
        encendida, y por eso una emisora apagada no tiene stream, ni contador
        de oyentes, ni nada sonando. Se enciende al iniciar AutoDJ (Pro) o,
        simplemente, al salir en vivo. Consulta{" "}
        <Link href="/es/help/turning-your-station-on-and-off">
          cómo encender y apagar tu emisora
        </Link>
        .
      </p>

      <h2>La lista de pendientes</h2>
      <p>
        La etiqueta <strong>set up</strong>{" "}de la barra superior (“2 of 5 set
        up”) abre lo que aún vale la pena hacer: la imagen, una descripción,
        música para AutoDJ, tus enlaces, tu primer oyente. Cada punto es una
        fila que te lleva directamente a él. La etiqueta desaparece cuando lo
        has hecho todo. Lo de la música para AutoDJ solo aparece en Pro.
      </p>
    </>
  )
}
