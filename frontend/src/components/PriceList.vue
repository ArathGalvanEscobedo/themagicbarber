<script setup>
import { site } from '../config/site.js'
import { waLink } from '../utils/whatsapp.js'
import Icon from './Icon.vue'

const msg = (s) => (s.message ? site.whatsapp.messages[s.message] : site.whatsapp.messages.service(s.name.toLowerCase()))
</script>

<template>
  <section id="precios" class="section prices" aria-labelledby="precios-title">
    <img class="prices__mark" src="/images/logo.webp" width="560" height="483" alt="" aria-hidden="true" loading="lazy" />
    <div class="container prices__grid">
      <div v-reveal class="prices__intro">
        <h2 id="precios-title" class="h2">Precios</h2>
        <p class="lead">Precios claros, en pesos mexicanos. Si tienes una duda, pregunta por WhatsApp antes de venir.</p>
        <a class="btn btn--ghost" :href="waLink()" target="_blank" rel="noopener noreferrer"><Icon name="whatsapp" />Pedir cita</a>
      </div>

      <ul class="list">
        <li v-for="(s, i) in site.services" :key="s.name" v-reveal="i" class="row">
          <div class="row__line">
            <span class="row__name">{{ s.name }}</span>
            <span class="row__dots" aria-hidden="true"></span>
            <span class="row__price" :class="{ soft: !s.price || !s.price.startsWith('$') }">{{ s.price || 'Pregunta' }}</span>
          </div>
          <p v-if="s.note" class="row__note">
            {{ s.note }}
            <a :href="waLink(msg(s))" target="_blank" rel="noopener noreferrer">Preguntar</a>
          </p>
        </li>
      </ul>
    </div>
  </section>
</template>

<style scoped>
.prices { position: relative; overflow: hidden; background: var(--bg-2); border-block: 1px solid var(--line); }
.prices__mark {
  animation: mark-drift 14s ease-in-out infinite alternate;
  position: absolute; right: -6%; top: 50%; width: min(70vw, 760px); transform: translateY(-50%);
  opacity: 0.07; filter: grayscale(1); mix-blend-mode: lighten; pointer-events: none;
}
@keyframes mark-drift { from { translate: 0 -2%; rotate: -2deg; } to { translate: 0 2%; rotate: 2deg; } }
.prices__grid { position: relative; display: grid; gap: 2.5rem; }
@media (min-width: 960px) { .prices__grid { grid-template-columns: minmax(0, 4fr) minmax(0, 7fr); gap: 4rem; align-items: start; } }
.prices__intro { display: grid; gap: 1.25rem; justify-items: start; }
@media (min-width: 960px) { .prices__intro { position: sticky; top: calc(var(--nav-h) + 2rem); } }

.row { padding-block: 1rem; border-bottom: 1px solid var(--line); }
.row:first-child { padding-top: 0; }
.row__line { display: flex; align-items: baseline; gap: 1rem; }
.row__name { font-family: var(--display); font-weight: 800; font-size: clamp(1.9rem, 5vw, 2.6rem); line-height: 1; }
.row__dots { flex: 1; min-width: 1.5rem; border-bottom: 2px dotted rgba(255, 255, 255, 0.18); transform: translateY(-0.3em); }
.row__price { font-family: var(--display); font-weight: 900; font-size: clamp(2rem, 5.4vw, 2.75rem); line-height: 1; white-space: nowrap; }
.row__price.soft { font-weight: 800; font-size: clamp(1.4rem, 3.6vw, 1.75rem); color: var(--muted); }
.row__note { margin-top: 0.35rem; font-size: 0.9rem; color: var(--muted); display: flex; flex-wrap: wrap; gap: 0 0.6rem; }
.row__note a {
  color: var(--text); font-weight: 600; text-decoration: underline; text-decoration-color: var(--red);
  text-decoration-thickness: 2px; text-underline-offset: 0.25em; padding-block: 0.6rem; margin-block: -0.6rem;
}
</style>
