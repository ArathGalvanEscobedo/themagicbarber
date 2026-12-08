/**
 * CONFIGURACIÓN CENTRAL DEL SITIO: The Magic Barber
 * Todo el contenido editable vive aquí: WhatsApp, precios, cortes,
 * dirección, horarios, redes y textos.
 *
 * Los valores PENDING y los textos marcados PROVISIONAL deben
 * revisarse con la barbería antes de publicar.
 */

export const PENDING = '[POR CONFIRMAR]'

export const site = {
  name: 'The Magic Barber',
  city: 'Ciudad Hidalgo, Michoacán',
  cityShort: 'Cd. Hidalgo',

  /* WhatsApp: código de país (52 = México) + número a 10 dígitos, sin espacios */
  whatsapp: {
    number: '527861437927',
    display: '786 143 7927',
    messages: {
      appointment: 'Buen día, ¿me podría dar horarios disponibles para cita, por favor?',
      service: (name) => `Hola, vi su página web y quiero preguntar por el servicio de ${name}.`,
      gallery: (label) => `Hola, vi en su página el corte "${label}" y quiero uno así. ¿Me dan cita?`,
      photo: 'Hola, vi su página web. Les mando la foto del corte que quiero para que me digan cómo queda y cuánto cuesta.',
      hours: 'Hola, ¿qué horario tienen hoy?',
    },
  },

  /* Encabezado */
  hero: {
    title: 'The Magic Barber',
    text: 'Barbería en Ciudad Hidalgo especializada en fades, delineados y diseños. Pide tu cita por WhatsApp y llega a tu hora.',
  },

  /* Lámina de cortes: fotos reales en /public/images.
     El número (Nº) es el orden en esta lista. */
  cuts: [
    { src: '/images/corte-3.webp', w: 586, h: 649, label: 'Fade bajo', detail: 'Degradado bajo, nuca limpia', alt: 'Corte con fade bajo en la nuca, vista posterior', position: '55% 40%', scale: 1.05 },
    { src: '/images/corte-2.webp', w: 519, h: 516, label: 'Texturizado con líneas', detail: 'Fade con doble línea a navaja', alt: 'Corte texturizado con fade y doble línea de diseño, vista lateral', position: '60% 75%', scale: 1.22 },
    { src: '/images/corte-4.webp', w: 455, h: 545, label: 'Peinado con diseño', detail: 'Fade medio y línea sobre la oreja', alt: 'Corte peinado con fade medio y diseño de línea sobre la oreja', position: '45% 55%', scale: 1.12 },
    { src: '/images/corte-1.webp', w: 612, h: 563, label: 'Volumen con diseño', detail: 'Volumen al frente, línea en la nuca', alt: 'Corte con volumen peinado hacia el frente, fade bajo y línea de diseño en la nuca', position: '55% 70%', scale: 1.18 },
  ],

  /* Servicios y precios (MXN), tomados de la lista de precios de la barbería.
     price: null = se muestra "Pregunta" (precio pendiente de confirmar). */
  services: [
    { name: 'Corte adulto', price: '$100' },
    { name: 'Corte completo', price: '$120', note: 'Pregunta qué incluye' },
    { name: 'Barba', price: '$40' },
    { name: 'Delineado', price: '$40' },
    { name: 'Ceja', price: '$10' },
    { name: 'Diseño', price: 'A cotizar', note: 'Se cobra aparte, según el diseño' },
  ],

  /* Ubicación */
  location: {
    street: 'Niños Héroes 44',
    area: 'Col. Niños Héroes, Vasco de Quiroga',
    cityLine: '61154 Cd. Hidalgo, Mich.',
    mapsUrl: 'https://maps.app.goo.gl/8vSYoE928ygPGb2M7',
    lat: 19.695467,
    lng: -100.5492733,
  },

  /* Horarios.
     days = texto que se muestra · daysOfWeek = 0 domingo … 6 sábado
     time = texto que se muestra · ranges = horas en formato 24 h (para Google) */
  hours: [
    {
      days: 'Lunes a sábado',
      daysOfWeek: [1, 2, 3, 4, 5, 6],
      time: '11:00 am – 2:00 pm y 4:00 – 7:00 pm',
      ranges: [['11:00', '14:00'], ['16:00', '19:00']],
    },
    {
      days: 'Domingo',
      daysOfWeek: [0],
      time: '11:00 am – 2:00 pm',
      ranges: [['11:00', '14:00']],
    },
  ],

  /* Redes sociales: deja la url vacía ('') para ocultar el enlace */
  social: [
    { name: 'Instagram', url: 'https://www.instagram.com/themagic_barber34/' },
    { name: 'Facebook', url: '' },
    { name: 'TikTok', url: '' },
  ],


  shopPhoto: { src: '/images/local.webp', w: 508, h: 668, alt: 'Entrada de The Magic Barber: poste de barbería, sillón negro y piso ajedrezado' },
}

export const hoursPending = site.hours.every((h) => h.time === PENDING)

/** Horario del día de hoy (según la fecha del visitante) */
export function todayHours(date = new Date()) {
  const d = date.getDay()
  return site.hours.find((h) => h.daysOfWeek?.includes(d)) || null
}

export const navLinks = [
  { id: 'trabajos', label: 'Trabajos' },
  { id: 'precios', label: 'Precios' },
  { id: 'ubicacion', label: 'Ubicación' },
]
