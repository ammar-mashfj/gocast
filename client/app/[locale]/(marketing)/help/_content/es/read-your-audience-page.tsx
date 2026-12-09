import Link from "next/link"
import { ZoomableImage } from "@/components/content/ZoomableImage"
import type { HelpTranslation } from "../articles"

export const meta = {
  title: "Cómo leer tu página de audiencia",
  description:
    "Qué cuenta el gráfico, qué significan los desgloses y los números que a propósito no te enseñamos.",
} satisfies Omit<HelpTranslation, "Body">

export default function Body() {
  return (
    <>
      <p>
        La página <strong>Audience</strong>{" "}responde a una pregunta distinta
        que la página de tu emisora. La página de la emisora te dice si tu
        emisora funciona; esta te dice si hay alguien al otro lado. Puedes ver
        los últimos 7, 30 o 90 días.
      </p>

      <h2>El gráfico es tiempo de escucha</h2>
      <p>
        Una sola medida, y es la única a propósito: una barra por día de{" "}
        <strong>tiempo de escucha</strong>{" "}(el total de minutos que la gente
        pasó escuchando) en lugar de un recuento de personas.
      </p>
      <p>
        Es la medida honesta para la radio. Cuarenta personas que se quedaron
        una hora cada una son un público de verdad; cuatrocientas que se fueron
        a los diez segundos no lo son, y un gráfico de llegadas pondría el
        segundo caso por encima. El tiempo de escucha no se puede inflar con un
        enlace que recibe muchos clics.
      </p>
      <p>
        Pasa el cursor por un día y la línea sobre el gráfico muestra el tiempo
        de escucha de ese día, su pico y cuántos oyentes hubo. Esos dos últimos
        se dejan fuera del gráfico a propósito:
        están en escalas completamente distintas, y dibujarlos juntos
        necesitaría un segundo eje, con el que los cruces parecen
        acontecimientos cuando no significan nada.
      </p>

      <ZoomableImage
        src="/help/audience-chart.webp"
        alt="La página Audience: Listening time, Daily listeners, Peak at once y Average listen arriba, y debajo una barra por día de tiempo de escucha de los últimos treinta días, la de hoy en un violeta más brillante."
        width={2480}
        height={854}
       
      />

      <h2>Los desgloses</h2>
      <p>
        Países, dispositivos, navegadores y referentes. Los referentes son los
        que hay que mirar si quieres crecer: te dicen cuáles de los sitios
        donde publicaste tu enlace te trajeron gente de verdad.
      </p>
      <p>
        <strong>Los porcentajes son sobre lo que se pudo identificar</strong>,
        no sobre todo tu público. Si una escucha no se pudo ubicar en un país,
        se deja fuera de la lista de países en lugar de echarla a un cajón de
        “Desconocido”: lo desconocido suele ser la entrada más grande y no te
        dice nada con lo que puedas actuar. Así que el reparto por países
        responde a “de los oyentes que puedo ubicar, ¿dónde están?”.
      </p>

      <ZoomableImage
        src="/help/audience-breakdowns.webp"
        alt="Las tarjetas Countries y Devices: cada país con su código de dos letras, su tiempo de escucha y su porcentaje, una nota que indica cuántas escuchas se pudieron ubicar, y el reparto entre móvil, tableta y ordenador."
        width={2480}
        height={750}
       
      />

      <h2>Lo que no te dice</h2>
      <p>
        Conviene saberlo para no ponerte a buscarlo:
      </p>
      <ul>
        <li>
          <strong>No separa el vivo de AutoDJ.</strong>{" "}Los números son de la
          emisora, no de una emisión concreta.
        </li>
        <li>
          <strong>Una sesión que sigue en curso no se cuenta del todo</strong>{" "}
          hasta que termina, así que la barra de hoy siempre se queda corta.
          Compara hoy con ayer mañana.
        </li>
        <li>
          <strong>No es en tiempo real.</strong>{" "}El número de oyentes en
          directo de la página de tu emisora es el que hay que mirar mientras
          emites.
        </li>
      </ul>

      <h2>En el plan Free</h2>
      <p>
        La página Audience muestra quién está escuchando ahora mismo y el
        máximo que has tenido a la vez; no hay historial. Pro guarda 90 días.
        Mira{" "}
        <Link href="/es/help/free-and-pro">qué tienes con Free y con Pro</Link>.
      </p>
    </>
  )
}
