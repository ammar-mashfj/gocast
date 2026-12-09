import Link from "next/link"
import { ZoomableImage } from "@/components/content/ZoomableImage"
import type { HelpTranslation } from "../articles"

export const meta = {
  title: "Encender y apagar tu emisora",
  description:
    "Qué hace el botón de encendido, qué significa cada estado y por qué salir en vivo enciende la emisora por ti.",
} satisfies Omit<HelpTranslation, "Body">

export default function Body() {
  return (
    <>
      <p>
        La tarjeta grande de arriba en el <strong>Overview</strong>{" "}de tu
        emisora te dice si alguien puede oír algo, y tiene los botones que lo
        cambian: salir en vivo, iniciar AutoDJ, apagar la emisora. La franja de
        arriba de cada página del panel muestra el mismo estado, con un atajo a
        lo siguiente que probablemente quieras hacer.
      </p>

      <h2>Dos preguntas, no una</h2>
      <p>
        La página de la emisora las responde por separado, y mantenerlas
        separadas es la clave para entenderla:
      </p>
      <ul>
        <li>
          <strong>¿Alguien puede oír esta emisora?</strong>{" "}Eso es el
          encendido. Una emisora solo ocupa un servidor de emisión mientras está
          encendida, y por eso una emisora fuera del aire no tiene stream, ni
          contador de oyentes, ni información de lo que suena.
        </li>
        <li>
          <strong>¿Qué están oyendo?</strong>{" "}Eso es la fuente: tú, en vivo;
          o AutoDJ; o todavía nada.
        </li>
      </ul>
      <p>
        Estar en vivo no es una versión más grande de estar al aire. Es estar
        al aire <em>con una persona como fuente</em>.
      </p>

      <ZoomableImage
        src="/help/station-power.webp"
        alt="La tarjeta superior del Overview de una emisora fuera del aire: la imagen y el nombre de la emisora, Copy player link, QR code &amp; embed y Open, luego los botones Go live now y Start AutoDJ, con Listening now y los totales de la emisora al lado."
        width={2480}
        height={660}
      />

      <h2>Qué significa cada estado</h2>
      <table>
        <thead>
          <tr>
            <th>Estado</th>
            <th>Qué está pasando</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>Off air</strong></td>
            <td>
              No hay servidor ni stream. La página del reproductor muestra el
              campo para recibir avisos.
            </td>
          </tr>
          <tr>
            <td><strong>Starting…</strong></td>
            <td>El servidor se está poniendo en marcha. Normalmente, unos segundos.</td>
          </tr>
          <tr>
            <td><strong>Going live</strong></td>
            <td>
              La emisora está encendida y espera a que empieces tu programa.
              Los oyentes oyen silencio hasta que lo hagas.
            </td>
          </tr>
          <tr>
            <td><strong>Live</strong> / <strong>Live · Mic</strong></td>
            <td>
              Una persona está emitiendo, desde el estudio o desde un
              codificador. El segundo aparece mientras tu micro está abierto en
              este navegador.
            </td>
          </tr>
          <tr>
            <td><strong>Show ended</strong></td>
            <td>
              Tu programa desde este navegador acaba de terminar y el panel está
              comprobando qué suena ahora. Desaparece en un momento.
            </td>
          </tr>
          <tr>
            <td><strong>On air · AutoDJ</strong></td>
            <td>
              La emisora funciona sin nadie en vivo: AutoDJ (Pro) está poniendo
              tu música. La tarjeta dice qué lista.
            </td>
          </tr>
          <tr>
            <td><strong>Silence</strong></td>
            <td>
              La emisora funciona, pero emite silencio: AutoDJ no tiene nada que
              poner. Añade canciones a la lista de AutoDJ o sal en vivo.
            </td>
          </tr>
          <tr>
            <td><strong>Checking</strong></td>
            <td>
              El panel acaba de abrirse y todavía no ha recibido respuesta de la
              emisora. No dice nada sobre lo que oyen los oyentes.
            </td>
          </tr>
          <tr>
            <td><strong>No answer</strong></td>
            <td>
              El panel no consigue contactar con la emisora ahora mismo y sigue
              intentándolo. Se quita con la siguiente respuesta.
            </td>
          </tr>
          <tr>
            <td><strong>Not heard</strong></td>
            <td>
              La emisora funciona y produce audio, pero no está saliendo. Nadie
              puede oírla. Esto nos toca arreglarlo a nosotros: si no se resuelve
              solo en un minuto o dos, escríbenos.
            </td>
          </tr>
        </tbody>
      </table>

      <h2>Los botones</h2>
      <ul>
        <li>
          <strong>Go live now</strong>{" "}abre el estudio, donde compruebas tu
          micro y tu escaleta antes de salir al aire desde el navegador. Si
          AutoDJ está sonando, se pausa hasta que termines.
        </li>
        <li>
          <strong>Start AutoDJ</strong>{" "}(Pro) enciende la emisora y pone tu
          música sin nadie en vivo.
        </li>
        <li>
          <strong>Turn station off</strong>{" "}(pone{" "}
          <strong>Stop AutoDJ</strong>{" "}mientras AutoDJ está sonando, y
          pregunta antes) lo para todo. Quien esté escuchando se queda sin
          sonido, y la página del reproductor muestra la emisora fuera del aire.
        </li>
      </ul>
      <p>
        Si estás en vivo desde otro navegador u otro ordenador, la tarjeta dice{" "}
        <strong>You’re live from another browser</strong>{" "}y no tiene botón
        para parar. Termina el programa desde el estudio de ese navegador:
        pararlo desde aquí solo haría que ese estudio se reconectara y volviera
        a encender la emisora.
      </p>

      <h2>Salir en vivo la enciende por ti</h2>
      <p>
        Nunca tienes que encenderla antes. Empezar una emisión enciende la
        emisora en el mismo paso, porque no tiene ningún sentido querer estar
        en vivo en una emisora apagada.
      </p>

      <h2>Parar</h2>
      <p>
        Salir del aire termina la emisión para todos los que estén escuchando y
        libera el servidor. Si hay un codificador externo conectado, la app te
        lo dice y te pide que confirmes antes de cortarlo, en lugar de dejar
        sin suelo, sin avisar, a un programa que se está emitiendo desde otra
        aplicación.
      </p>
      <p>
        Las emisoras también se apagan <em>solas</em>{" "}tras diez minutos sin
        producir audio y sin nadie conectado. Consulta{" "}
        <Link href="/es/help/my-station-went-off-air">
          mi emisora salió del aire sola
        </Link>
        .
      </p>
    </>
  )
}
