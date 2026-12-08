<script setup>
import { ref } from 'vue'
import { site } from '../config/site.js'
import { waLink } from '../utils/whatsapp.js'
import Icon from './Icon.vue'
import LightboxModal from './LightboxModal.vue'

const open = ref(null)
</script>

<template>
  <section id="trabajos" class="section gallery" aria-labelledby="trabajos-title">
    <div class="container">
      <div class="gallery__head">
        <h2 v-reveal id="trabajos-title" class="h2">Diseños que destacan</h2>
        <p v-reveal="1" class="lead">Cortes reales hechos en la barbería. Toca uno para verlo grande y pedirlo igual.</p>
      </div>

      <ul class="grid">
        <li v-for="(c, i) in site.cuts" :key="c.src" v-reveal="i" class="shot">
          <button class="shot__btn" :aria-label="`Ver grande: ${c.label}`" @click="open = i">
            <img :src="c.src" :width="c.w" :height="c.h" :alt="c.alt" :style="{ objectPosition: c.position }" loading="lazy" decoding="async" />
            <span class="shot__cap"><span>{{ c.label }}</span><Icon name="expand" /></span>
          </button>
        </li>
      </ul>

      <p v-reveal class="gallery__more">
        ¿Tienes otro corte en mente?
        <a class="link" :href="waLink(site.whatsapp.messages.photo)" target="_blank" rel="noopener noreferrer">Manda tu foto por WhatsApp</a>
      </p>
    </div>

    <LightboxModal v-if="open !== null" v-model:index="open" @close="open = null" />
  </section>
</template>

<style scoped>
.gallery__head { display: grid; gap: 1rem; margin-bottom: clamp(2rem, 5vw, 3rem); }
@media (min-width: 900px) { .gallery__head { grid-template-columns: 1fr auto; align-items: end; } }

.grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: clamp(0.75rem, 2vw, 1.25rem); }
@media (min-width: 900px) { .grid { grid-template-columns: repeat(4, minmax(0, 1fr)); } }
.shot:nth-child(even) { margin-top: clamp(1.5rem, 4vw, 2.75rem); }

.shot__btn {
  position: relative; display: block; width: 100%;
  border-radius: var(--r); overflow: hidden; border: 1px solid var(--line);
  background: var(--surface);
}
.shot__btn img { width: 100%; aspect-ratio: 4 / 5; object-fit: cover; transition: transform 0.7s var(--ease), filter 0.4s; }
.shot__btn:hover img { transform: scale(1.04); }
.shot__cap {
  position: absolute; inset: auto 0 0 0; display: flex; align-items: center; justify-content: space-between; gap: 0.5rem;
  padding: 2.5rem 0.9rem 0.8rem; text-align: left;
  background: linear-gradient(0deg, rgba(0,0,0,0.85), transparent);
  font-family: var(--display); font-weight: 800; font-size: 1.25rem; line-height: 1;
}
.shot__cap svg { width: 16px; height: 16px; flex: none; opacity: 0.8; }

.gallery__more { margin-top: clamp(2.5rem, 6vw, 3.5rem); color: var(--muted); display: flex; flex-wrap: wrap; align-items: center; gap: 0 0.75rem; }
</style>
