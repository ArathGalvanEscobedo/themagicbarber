<script setup>
import { site, hoursPending, todayHours } from '../config/site.js'
import { waLink } from '../utils/whatsapp.js'
import Icon from './Icon.vue'

const loc = site.location
const today = todayHours()
const directions = `https://www.google.com/maps/dir/?api=1&destination=${loc.lat},${loc.lng}`
const embed = `https://maps.google.com/maps?q=${loc.lat},${loc.lng}&z=16&output=embed`
</script>

<template>
  <section id="ubicacion" class="section loc" aria-labelledby="ubicacion-title">
    <div class="container">
      <h2 v-reveal id="ubicacion-title" class="h2">Ubicación</h2>
      <p v-reveal="1" class="lead loc__addr">{{ loc.street }}, {{ loc.area }}, {{ loc.cityLine }}</p>

      <div v-reveal="2" class="loc__frame">
        <iframe :src="embed" title="Mapa de The Magic Barber en Niños Héroes 44, Ciudad Hidalgo" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>

        <div class="card">
          <p class="card__title"><Icon name="clock" />Horario</p>
          <template v-if="hoursPending">
            <p class="card__pending">Horario por confirmar.</p>
            <a class="link" :href="waLink(site.whatsapp.messages.hours)" target="_blank" rel="noopener noreferrer">Pregunta el de hoy por WhatsApp</a>
          </template>
          <dl v-else class="card__hours">
            <div v-for="h in site.hours" :key="h.days" :class="{ today: h === today }">
              <dt>{{ h.days }}<span v-if="h === today" class="card__today">Hoy</span></dt>
              <dd>{{ h.time }}</dd>
            </div>
          </dl>
          <a class="btn btn--red card__btn" :href="directions" target="_blank" rel="noopener noreferrer"><Icon name="send" />Cómo llegar</a>
          <a class="card__maps" :href="loc.mapsUrl" target="_blank" rel="noopener noreferrer">Abrir en Google Maps</a>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.loc__addr { margin-top: 0.75rem; }
.loc__frame {
  position: relative; margin-top: clamp(2rem, 5vw, 3rem);
  display: grid; border-radius: var(--r-lg); overflow: hidden; border: 1px solid var(--line);
  background: var(--surface);
}
.loc__frame iframe {
  width: 100%; height: 340px; border: 0;
  filter: invert(0.92) hue-rotate(180deg) grayscale(0.6) brightness(0.9) contrast(0.95);
}
.card {
  display: grid; gap: 0.6rem; justify-items: start;
  padding: 1.5rem; background: var(--surface); border-top: 1px solid var(--line);
}
.card__title { display: flex; align-items: center; gap: 0.5rem; font-family: var(--display); font-weight: 800; font-size: 1.6rem; line-height: 1; }
.card__title svg { width: 20px; height: 20px; color: var(--muted); }
.card__pending { color: var(--muted); }
.card__hours { width: 100%; }
.card__hours > div { display: flex; justify-content: space-between; gap: 1rem; padding-block: 0.35rem; font-size: 0.9rem; border-bottom: 1px solid var(--line); }
.card__hours > div { flex-direction: column; gap: 0.1rem; padding-block: 0.6rem; }
.card__hours dt { color: var(--muted); display: flex; align-items: center; gap: 0.5rem; }
.card__hours dd { font-weight: 600; }
.card__hours .today dt { color: var(--text); }
.card__today { font-size: 0.7rem; font-weight: 700; color: #fff; background: var(--red); padding: 0.1rem 0.45rem; border-radius: 99px; }
.card__btn { width: 100%; margin-top: 0.75rem; }
.card__maps { justify-self: center; min-height: 44px; display: inline-flex; align-items: center; font-size: 0.9rem; color: var(--muted); }
.card__maps:hover { color: var(--text); }

@media (min-width: 860px) {
  .loc__frame iframe { height: 520px; }
  .card {
    position: absolute; top: 1.5rem; left: 1.5rem; width: 20rem;
    background: rgba(19, 19, 19, 0.94); border: 1px solid var(--line-2); border-radius: var(--r);
    box-shadow: 0 24px 50px -16px rgba(0, 0, 0, 0.85);
    -webkit-backdrop-filter: blur(8px); backdrop-filter: blur(8px);
  }
}
</style>
