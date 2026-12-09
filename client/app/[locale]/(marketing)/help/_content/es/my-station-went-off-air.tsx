import Link from "next/link"
import type { HelpTranslation } from "../articles"

export const meta = {
  title: "Mi emisora se quedó fuera del aire sola",
  description:
    "Las emisoras se paran solas tras diez minutos de silencio. Qué cuenta como silencio y qué no.",
} satisfies Omit<HelpTranslation, "Body">

export default function Body() {
  return (
    <>
      <p>
        Las emisoras se quedan fuera del aire solas tras{" "}
        <strong>diez minutos sin producir audio y sin nada conectado que
        pudiera empezar a producirlo</strong>. Esa es toda la regla, y explica
        casi todos los casos de una emisora que se para sola.
      </p>

      <h2>Lo que no lo provoca</h2>
      <p>
        <strong>No tener oyentes.</strong>{" "}El número de oyentes no influye
        para nada en esta decisión. Una rotación sonando para una sala vacía es
        justo lo que pagas, y pararla sería una caída, no un ahorro. Tu emisora
        sonará para nadie todo el tiempo que haga falta.
      </p>
      <p>
        <strong>Un micrófono silenciado.</strong>{" "}Una vez conectado, estás
        conectado. El silencio mientras buscas un disco no para tu emisora, y
        tampoco un silencio de cinco minutos que dejaste a propósito.
      </p>

      <h2>Lo que sí lo provoca</h2>
      <ul>
        <li>
          <strong>Encenderla y luego no conectarte.</strong>{" "}El clásico:
          pusiste la emisora al aire, te fuiste a configurar el codificador y
          tardaste más de diez minutos. No había nada conectado ni nada
          sonando, así que parece exactamente una emisora abandonada.
        </li>
        <li>
          <strong>Terminar una emisión en vivo sin AutoDJ.</strong>{" "}En el plan
          Free no hay nada a lo que volver, así que la emisora se queda en
          silencio y luego se para. Es normal y no es un fallo: así funciona el{" "}
          <Link href="/es/help/free-and-pro">plan Free</Link>.
        </li>
        <li>
          <strong>Una rotación vacía o rota.</strong>{" "}AutoDJ sin nada dentro
          produce silencio, y silencio sin nada que poner es una emisora
          inactiva.
        </li>
      </ul>

      <h2>Si se paró con la rotación llena</h2>
      <p>
        Eso es distinto, y queremos saberlo. Una emisora que tenía música que
        poner y no emitía nada es un fallo, no una emisora inactiva, y el
        sistema sabe distinguirlas. Escribe a{" "}
        <a href="mailto:hello@gocast.fm">hello@gocast.fm</a>{" "}con el nombre de
        tu emisora y más o menos cuándo pasó.
      </p>

      <h2>Cómo evitarlo</h2>
      <p>
        Conecta primero el codificador y enciende la emisora después, o al
        menos haz las dos cosas seguidas. Si quieres una emisora que esté
        siempre encendida, dale una{" "}
        <Link href="/es/help/playlists-and-the-rotation">lista predeterminada</Link>{" "}
        con algo dentro: a una emisora con audio que poner esto nunca la para.
      </p>
    </>
  )
}
