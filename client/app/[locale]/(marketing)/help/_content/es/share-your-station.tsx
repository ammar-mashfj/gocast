import Link from "next/link"
import { ZoomableImage } from "@/components/content/ZoomableImage"
import type { HelpTranslation } from "../articles"

export const meta = {
  title: "Comparte tu emisora",
  description:
    "El enlace, cómo se ve cuando alguien lo pega en algún sitio y la lista de aviso para quien llega mientras no estás al aire.",
} satisfies Omit<HelpTranslation, "Body">

export default function Body() {
  return (
    <>
      <p>
        Un solo enlace lo hace todo:{" "}
        <code>gocast.fm/station/your-station</code>. Funciona en cualquier móvil
        u ordenador, no necesita cuenta ni app, y es el mismo enlace estés al
        aire o no.
      </p>

      <h2>Desde el panel</h2>
      <p>
        En el Overview de tu emisora,{" "}
        <strong>Copy player link</strong>{" "}lo copia, listo para pegarlo en
        cualquier chat, publicación o correo. Al lado,{" "}
        <strong>QR code &amp; embed</strong>{" "}tiene el{" "}
        <strong>Tune-in code</strong>: un código QR que puedes descargar como
        PNG. En el móvil también tiene <strong>Send with…</strong>, para
        cualquier app que tengas.
        El QR es el que más se infravalora: va en un cartel, un flyer, una
        pegatina en la funda de un disco, la esquina de un vídeo, y está
        generado para escanearse bien con la cámara de un móvil barato y con
        poca luz, no solo para quedar bonito.
      </p>

      <ZoomableImage
        src="/help/share-qr.webp"
        alt="El cuadro Tune-in code: un código QR de la emisora, bajo la sugerencia de ponerlo en un cartel, un flyer o al final de una sesión."
        width={840}
        height={852}
      />

      <h2>Lo que ve alguien cuando lo pegas</h2>
      <p>
        La imagen, el nombre y la descripción de tu emisora, en la tarjeta de
        vista previa que las apps de chat y las redes sociales crean a partir
        de un enlace. Esa es la verdadera razón para rellenarlos: la
        descripción no es decoración, es tu presentación, y llega antes de que
        nadie pulse play.
      </p>

      <h2>Quien llega mientras no estás al aire</h2>
      <p>
        Será la mayoría. La{" "}
        <Link href="/es/help/your-player-page">página del reproductor</Link>{" "}lo
        resuelve con un único campo, un correo para avisarle la próxima vez
        que salgas en vivo, así que quien llega a una emisora en silencio se
        convierte en público de tu próximo programa en lugar de irse.
      </p>

      <h2>En tu propia web</h2>
      <p>
        Un enlace está bien, pero un reproductor que se pueda pulsar sin salir
        de tu página está mejor. Mira{" "}
        <Link href="/es/help/embed-the-player">cómo insertar el reproductor en tu web</Link>.
      </p>
    </>
  )
}
