import config from '../../contact.config.json';

/**
 * Configuración del formulario de contacto, en un solo sitio.
 *
 * El remitente es el de pruebas de Resend, que **solo entrega al correo dueño de
 * la cuenta**. Cuando haya un dominio verificado en Resend, cambia `sender` en
 * `contact.config.json` y no hay que tocar nada más.
 */
export const CONTACT_SENDER = config.sender;

/** Variables que el formulario necesita en ejecución. */
export const CONTACT_REQUIRED_ENV: readonly string[] = config.requiredEnv;

/** Devuelve los nombres de las variables que faltan. No imprime sus valores. */
export function missingContactConfig(
  env: Record<string, string | undefined> = process.env,
): string[] {
  return CONTACT_REQUIRED_ENV.filter((key) => !env[key]?.trim());
}

/** Destino de los mensajes, o `null` si la configuración está incompleta. */
export function readContactRecipient(
  env: Record<string, string | undefined> = process.env,
): string | null {
  const value = env.CONTACT_EMAIL?.trim();
  return value ? value : null;
}
