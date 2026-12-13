'use server';

import { Resend } from 'resend';

import { contactFormSchema, ContactFormValues } from '@/lib/schemas';
import {
  CONTACT_SENDER,
  missingContactConfig,
  readContactRecipient,
} from '@/lib/contact-config';

const UNAVAILABLE =
  'El formulario no está disponible ahora mismo. Escríbeme directamente por correo.';

/**
 * Codifica el dato para que se lea como texto y no como HTML.
 *
 * Sin esto, un visitante puede escribir etiquetas y fabricar enlaces o botones
 * dentro del correo que recibes. El nombre técnico es codificación de salida: el
 * mismo dato necesita codificaciones distintas según el contexto donde se inserta
 * (aquí, HTML; en una URL, otra distinta).
 */
function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export async function sendContactEmail(data: ContactFormValues) {
  const parsed = contactFormSchema.safeParse(data);

  if (!parsed.success) {
    return { success: false, error: 'Datos inválidos.' };
  }

  // Guardia de configuración: si falta alguna variable, se dice cuál en el log del
  // servidor y el visitante recibe un mensaje honesto en lugar de un error opaco.
  const missing = missingContactConfig();
  const recipient = readContactRecipient();

  if (missing.length > 0 || !recipient) {
    console.error(`[contacto] configuración incompleta: falta ${missing.join(', ') || 'CONTACT_EMAIL'}`);
    return { success: false, error: UNAVAILABLE };
  }

  const { name, email, message } = parsed.data;

  // El asunto es texto de cabecera, no HTML: se colapsan los espacios para que un
  // salto de línea no pueda colarse en las cabeceras del mensaje.
  const subjectName = name.replace(/\s+/g, ' ').trim();

  const resend = new Resend(process.env.RESEND_API_KEY);

  const { error } = await resend.emails.send({
    from: CONTACT_SENDER,
    to: [recipient],
    replyTo: email,
    subject: `Mensaje de ${subjectName} desde el portafolio`,
    // Alternativa en texto plano: ningún cliente se queda sin leerlo y los filtros
    // de spam puntúan mejor un correo con las dos versiones.
    text: [
      'Nuevo mensaje de contacto',
      '',
      `Nombre:  ${name}`,
      `Email:   ${email}`,
      '',
      'Mensaje:',
      message,
    ].join('\n'),
    html: `
      <h2>Nuevo mensaje de contacto</h2>
      <p><strong>Nombre:</strong> ${escapeHtml(name)}</p>
      <p><strong>Email:</strong> ${escapeHtml(email)}</p>
      <p><strong>Mensaje:</strong></p>
      <p>${escapeHtml(message).replace(/\n/g, '<br/>')}</p>
    `,
  });

  if (error) {
    console.error('Resend error:', error);
    return { success: false, error: 'Error al enviar el mensaje. Intenta de nuevo.' };
  }

  return { success: true };
}
