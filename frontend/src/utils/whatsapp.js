import { site } from '../config/site.js'

/** Genera un enlace directo de WhatsApp con mensaje prellenado. */
export function waLink(message = site.whatsapp.messages.appointment) {
  return `https://wa.me/${site.whatsapp.number}?text=${encodeURIComponent(message)}`
}
