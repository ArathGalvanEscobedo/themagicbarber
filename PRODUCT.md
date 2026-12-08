# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Clientes de una barbería de barrio en Ciudad Hidalgo, Michoacán (confirmado por el dueño):

- Jóvenes de 14 a 25 años que buscan fades, diseños a navaja y cortes de moda; suelen llegar con una foto de referencia.
- Hombres adultos que buscan corte, barba y arreglo regular.
- Niños, que llegan con sus papás (el papá o la mamá es quien decide y escribe).

Situación típica: la persona encuentra la página desde el celular (Google Maps, redes o un enlace compartido), revisa precios y cortes, y escribe por WhatsApp para pedir cita o preguntar.

## Product Purpose

Sitio de una sola página que funciona como escaparate digital de The Magic Barber: mostrar quién es la barbería, sus precios, fotos reales de cortes, dónde está y cómo contactarla. Éxito = que el visitante escriba por WhatsApp (pedir cita o preguntar) o abra la ruta para llegar.

## Positioning

Lo que el dueño confirma como diferencia frente a otras barberías de Ciudad Hidalgo:

- Fades muy limpios: el degradado es lo que más piden.
- Trato y ambiente: la gente regresa por la atención y el ambiente del local.

No se mencionan años de experiencia, premios, certificaciones ni nombres de barberos.

## Operating Context

- Citas y preguntas solo por WhatsApp (786 143 7927, `wa.me/527861437927`) con mensajes precargados. No hay sistema de reservas.
- Local físico: Niños Héroes 44, Col. Niños Héroes, Vasco de Quiroga, 61154 Cd. Hidalgo, Mich. Coordenadas 19.695467, -100.5492733. Google Maps: https://maps.app.goo.gl/8vSYoE928ygPGb2M7
- La barbería tiene una lista de precios impresa en papel, poste de barbero en la entrada y piso ajedrezado blanco y negro.

## Capabilities and Constraints

- Stack fijo: Vue 3 + Vite + JavaScript + HTML5 + CSS3, sin frameworks ni dependencias extra. Despliegue en Cloudflare Pages (`npm run build`, salida `dist`, raíz `frontend/`).
- Sin backend, base de datos, autenticación, formularios, calendario ni panel administrativo. Todo contacto va a WhatsApp.
- Todo el contenido editable vive en `frontend/src/config/site.js`.
- Precios confirmados (MXN): Corte adulto $100, Corte completo $120, Barba $40, Delineado $40, Ceja $10, Diseño "Extra".
- Pendientes (no inventar): horarios, redes sociales, qué incluye "Corte completo", precio de corte de niño (los niños son clientes pero no hay precio confirmado), si el número recibe llamadas además de WhatsApp, dominio.

## Brand Commitments

- Nombre: The Magic Barber.
- Logotipo original (letras "T" y "M" con poste de barbero, bisel crema/acero y contorno rojo y azul sobre negro `#0B0E12`): no se modifica ni se sustituye. Archivo fuente: `C:\Users\Arath\Downloads\Gemini_Generated_Image_48sf2j48sf2j48sf.jpeg`; versiones web en `frontend/public/images/logo*.webp`.
- Voz: español de México, natural, breve y creíble; sin frases publicitarias exageradas.
- No mencionar nombres de barberos.

## Evidence on Hand

- Fotos reales de cortes: `frontend/public/images/corte-1.webp` … `corte-4.webp` (resolución baja, ~450–610 px de ancho).
- Foto de la fachada/interior: `frontend/public/images/local.webp`.
- Lista de precios real (foto del usuario).
- No hay testimonios, reseñas, premios, años de experiencia ni fotos de stock; no deben fabricarse.

## Product Principles

1. WhatsApp es la única acción de conversión; debe estar a un toque desde cualquier punto, sobre todo en celular.
2. El trabajo real (fotos de cortes) es la prueba; nada de imágenes de stock o generadas.
3. Solo datos confirmados; lo pendiente se marca como pendiente, nunca se inventa.
4. Mobile-first: la mayoría llega desde el teléfono.
5. Hablarle a tres públicos (jóvenes, adultos, papás con niños) sin volverse genérico.
