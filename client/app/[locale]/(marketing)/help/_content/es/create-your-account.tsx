import Link from "next/link"
import type { HelpTranslation } from "../articles"

export const meta = {
  title: "Crea tu cuenta",
  description:
    "Registrarte con tu email o con Google, y por qué tienes que verificar tu dirección antes de poder emitir.",
} satisfies Omit<HelpTranslation, "Body">

export default function Body() {
  return (
    <>
      <p>
        Puedes registrarte de dos formas, y las dos llevan al mismo sitio.
      </p>
      <ul>
        <li>
          <strong>Con Google.</strong>{" "}Un clic y tu email ya queda
          verificado: puedes emitir enseguida.
        </li>
        <li>
          <strong>Con un email y una contraseña.</strong>{" "}Te enviamos un
          código. Hasta que lo introduces, la cuenta existe, pero no puede hacer
          gran cosa.
        </li>
      </ul>

      <h2>Por qué importa la verificación</h2>
      <p>
        Una cuenta sin verificar puede iniciar sesión, echar un vistazo, cambiar
        sus propios datos y leer sus notificaciones. Lo que no puede es crear
        una emisora, subir nada ni salir al aire. No es un recordatorio
        insistente: es el servidor el que rechaza esas peticiones, así que nada
        de lo que montes antes de verificar se guardará.
      </p>
      <p>
        Si el código no llega, mira primero en la carpeta de spam y luego pide
        otro desde la pantalla de verificación. Si el segundo tampoco llega, lo
        normal es que el problema sea la dirección: puedes corregirla desde la
        página de tu cuenta sin empezar de cero, porque esa página sigue
        accesible a propósito mientras no estás verificado.
      </p>

      <h2>No necesitas tarjeta</h2>
      <p>
        El plan gratuito es gratis para siempre, y no hay ningún periodo de
        prueba corriendo en segundo plano. Nunca te pedimos datos de pago para
        registrarte, ni te los pediremos para conservar la emisora que vas a
        crear en los próximos cinco minutos. Consulta{" "}
        <Link href="/es/help/free-and-pro">qué incluyen Free y Pro</Link>{" "}
        para ver dónde está exactamente la línea.
      </p>

      <h2>Siguiente paso</h2>
      <p>
        Una vez verificado y con la sesión iniciada, llegas a un panel vacío
        cuya única propuesta real es{" "}
        <Link href="/es/help/create-your-station">crear tu emisora</Link>.
      </p>
    </>
  )
}
