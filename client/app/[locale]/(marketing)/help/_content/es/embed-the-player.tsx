import Link from "next/link"
import type { HelpTranslation } from "../articles"

export const meta = {
  title: "Inserta el reproductor en tu web",
  description:
    "Poner un reproductor que funciona en tu propia página con un fragmento de HTML.",
} satisfies Omit<HelpTranslation, "Body">

export default function Body() {
  return (
    <>
      <p>
        Puedes poner un reproductor de GoCast que funciona directamente en tu
        propia web: una cajita con tu imagen, tu nombre, un botón de play y lo
        que esté sonando. Los visitantes escuchan sin salir de tu página.
      </p>

      <h2>Cómo conseguir el código</h2>
      <ol>
        <li>
          En el Overview de tu emisora, pulsa{" "}
          <strong>QR code &amp; embed</strong>{" "}y elige <strong>Embed</strong>.
        </li>
        <li>
          Te aparece una línea de HTML y una vista previa en vivo del
          reproductor real, a su tamaño real. Si se ve en esa vista previa, se
          verá en tu web.
        </li>
        <li id="volume-on-iphone">
          Marca <strong>Mute button</strong>{" "}o <strong>Volume slider</strong>{" "}para
          añadirlos al reproductor. El código y la vista previa cambian al
          marcarlos. En iPhone y iPad el volumen solo se controla con sus
          propios botones, así que el control de volumen no aparece ahí; el
          botón de silencio sí.
        </li>
        <li>
          Pega el código en tu página donde quieras que aparezca el
          reproductor.
        </li>
      </ol>

      <h2>Dónde funciona</h2>
      <p>
        En cualquier sitio donde puedas pegar HTML tal cual: una página hecha a
        mano, un bloque de HTML personalizado de WordPress, los bloques de
        código de Squarespace o Wix, Ghost, una web estática.
      </p>
      <p>
        Donde <em>no</em>{" "}funcionará es en cualquier sitio que elimine el
        HTML de lo que escribes: una publicación de Facebook, la mayoría de los
        foros, el cuerpo de un correo. Ahí hace falta el enlace normal. Mira{" "}
        <Link href="/es/help/share-your-station">comparte tu emisora</Link>.
      </p>

      <h2>Va con tu plan</h2>
      <p>
        Insertar el reproductor requiere Pro. Si el plan caduca, el código de
        tu web deja de mostrar un reproductor: la página en sí está bien,
        simplemente la caja no carga. Recupera Pro y vuelve sin que cambies
        nada, porque el código nunca cambia.
      </p>

      <h2>Es en vivo, no una copia</h2>
      <p>
        El reproductor insertado es tu emisora real. Cambia tu imagen o tu
        nombre y se actualiza solo; no hay nada que volver a pegar. Y cuando no
        estás al aire lo dice, igual que tu página del reproductor.
      </p>
      <p>
        Muestra cuánta gente está escuchando mientras estás al aire. Si{" "}
        <Link href="/es/help/your-player-page#hide-listener-count">ocultas el número de oyentes</Link>,
        el reproductor insertado también lo oculta.
      </p>
    </>
  )
}
