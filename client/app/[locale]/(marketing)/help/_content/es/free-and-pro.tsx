import Link from "next/link"
import type { HelpTranslation } from "../articles"

export const meta = {
  title: "Qué incluyen Free y Pro",
  description:
    "Todos los límites que cambian entre los dos planes, y cómo conseguir Pro.",
} satisfies Omit<HelpTranslation, "Body">

export default function Body() {
  return (
    <>
      <p>
        Dos planes. Free es gratis para siempre y no pide tarjeta. Pro cuesta
        $20 al mes.
      </p>

      <h2>Todas las diferencias</h2>
      {/* Scroll wrapper: the shared prose styles put `overflow-hidden` on
          tables, which CLIPS a table too wide for its column rather than
          letting it scroll. See the English article. */}
      <div className="overflow-x-auto">
        <table className="min-w-[26rem]">
        <thead>
          <tr>
            <th></th>
            <th>Free</th>
            <th>Pro</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Oyentes a la vez</td>
            <td>100</td>
            <td>1000</td>
          </tr>
          <tr>
            <td>Emitir desde el navegador</td>
            <td>Sí</td>
            <td>Sí</td>
          </tr>
          <tr>
            <td>Página del reproductor y enlaces para compartir</td>
            <td>Sí</td>
            <td>Sí</td>
          </tr>
          <tr>
            <td>AutoDJ: música que suena sin ti</td>
            <td>&mdash;</td>
            <td>3 GB de música</td>
          </tr>
          <tr>
            <td>Listas y programación</td>
            <td>&mdash;</td>
            <td>Sí</td>
          </tr>
          <tr>
            <td>Emitir desde BUTT, Mixxx, RadioDJ</td>
            <td>&mdash;</td>
            <td>Sí</td>
          </tr>
          <tr>
            <td>Reproductor para insertar en tu propia web</td>
            <td>&mdash;</td>
            <td>Sí</td>
          </tr>
          <tr>
            <td>Historial de audiencia</td>
            <td>Solo el número en directo</td>
            <td>90 días</td>
          </tr>
        </tbody>
        </table>
      </div>

      <h2>Qué significa en la práctica</h2>
      <p>
        Resumiendo con honestidad: <strong>Free necesita que estés
        ahí</strong>. Puedes tener una emisora de verdad, compartir un enlace de
        verdad y tener a cien personas escuchando a la vez, ya sea hablando,
        poniendo archivos de la cola o las dos cosas. Lo que no puedes es
        irte: la emisora suena mientras tu navegador está abierto y se calla
        cuando lo cierras, porque lo que la mantendría sonando sin ti es AutoDJ.
      </p>
      <p>
        <strong>Pro es la emisora que no se para.</strong>{" "}Sube música, dale
        una programación y habrá algo al aire a las cuatro de la mañana, estés
        despierto o no, y tú puedes entrar en vivo cuando quieras.
      </p>

      <h2>El límite de oyentes</h2>
      <p>
        Cuenta a las personas que escuchan <em>a la vez</em>, no por día ni por
        mes. Cien oyentes simultáneos es una emisora pequeña con muchísimo
        movimiento. No se mide nada por horas y no te espera ninguna factura de
        ancho de banda.
      </p>

      <h2>Cómo conseguir Pro</h2>
      <p>
        Cómpralo desde tu panel: cada función bloqueada tiene su botón. Elige
        una duración, paga y Pro se activa en cuanto se confirma el pago. Se
        paga por adelantado por la duración que elijas y no se renueva solo.
        Cancela cuando quieras y te devolvemos lo que pagaste, menos los meses
        que hayas usado al precio mensual. Nunca menos de cero, así que nunca
        debes más de lo que pagaste.
      </p>

      <h2>Si un plan caduca</h2>
      <p>
        No se borra nada. Tus archivos, listas y programación se quedan
        exactamente como están, y las funciones que necesitan Pro dejan de
        funcionar hasta que vuelva. Tu{" "}
        <Link href="/es/help/your-player-page">página del reproductor</Link>{" "}y
        tu enlace siguen funcionando todo el tiempo.
      </p>
    </>
  )
}
