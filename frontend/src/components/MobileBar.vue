<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { site } from '../config/site.js'
import { waLink } from '../utils/whatsapp.js'
import Icon from './Icon.vue'

const show = ref(false)
const directions = `https://www.google.com/maps/dir/?api=1&destination=${site.location.lat},${site.location.lng}`
const onScroll = () => { show.value = window.scrollY > window.innerHeight * 0.7 }
onMounted(() => { onScroll(); window.addEventListener('scroll', onScroll, { passive: true }) })
onBeforeUnmount(() => window.removeEventListener('scroll', onScroll))
</script>

<template>
  <div class="bar" :class="{ show }" :aria-hidden="!show">
    <a class="btn btn--ghost" :href="directions" target="_blank" rel="noopener noreferrer" :tabindex="show ? 0 : -1"><Icon name="send" />Cómo llegar</a>
    <a class="btn btn--red" :href="waLink()" target="_blank" rel="noopener noreferrer" :tabindex="show ? 0 : -1"><Icon name="whatsapp" />Pedir cita</a>
  </div>
</template>

<style scoped>
.bar {
  position: fixed; left: 0; right: 0; bottom: 0; z-index: 40;
  display: grid; grid-template-columns: 1fr 1.3fr; gap: 0.6rem;
  padding: 0.7rem var(--gutter) calc(0.7rem + env(safe-area-inset-bottom));
  background: rgba(10, 10, 10, 0.9); border-top: 1px solid var(--line);
  -webkit-backdrop-filter: blur(14px); backdrop-filter: blur(14px);
  transform: translateY(110%); transition: transform 0.4s var(--ease);
}
.bar.show { transform: none; }
.bar .btn { padding-inline: 0.75rem; }
:global(html.menu-open .bar) { transform: translateY(110%); }
@media (min-width: 900px) { .bar { display: none; } }
</style>
