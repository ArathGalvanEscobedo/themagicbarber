# The Magic Barber — Landing page

Sitio estático en **Vue 3 + Vite** (sin backend). Todo contacto va directo a WhatsApp.

## Desarrollo
```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # genera /dist
npm run preview   # prueba el build
```

## Editar contenido
Todo lo editable está en **`src/config/site.js`**:
- `whatsapp.number` — código de país + número (ej. `527861437927`). Mensajes prellenados en `whatsapp.messages`.
- `services` — servicios y precios.
- `location.address`, `hours` — reemplaza los textos `[POR CONFIRMAR]`.
- `social` — pega la URL de Instagram/Facebook/TikTok; si está vacía, no se muestra.
- `about` — textos de la sección Nosotros.
- `gallery` — fotos en `public/images/` (usa WebP, indica `w` y `h` reales).

## Publicar en Cloudflare Pages
1. Sube el repositorio a GitHub y en Cloudflare Pages elige *Create project → Connect to Git*.
2. Configuración:
   - **Framework preset:** Vue (o None)
   - **Root directory:** `frontend`
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
3. `public/_headers` define la caché de recursos estáticos.

También puedes subir la carpeta `dist` directamente (*Upload assets*).
