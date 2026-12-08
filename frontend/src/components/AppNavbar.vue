<script setup>
import { ref, watch, onMounted, onBeforeUnmount } from 'vue'
import { site, navLinks } from '../config/site.js'
import { waLink } from '../utils/whatsapp.js'
import Icon from './Icon.vue'

const open = ref(false)
const current = ref('')
const instagram = site.social.find((s) => s.name === 'Instagram' && s.url)
let io

const close = () => { open.value = false }
const onKey = (e) => { if (e.key === 'Escape') close() }
watch(open, (v) => {

  document.documentElement.classList.toggle('menu-open', v)
})

onMounted(() => {
  window.addEventListener('keydown', onKey)
  io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (en.isIntersecting) current.value = en.target.id
      else if (current.value === en.target.id) current.value = ''
    })
  }, { rootMargin: '-45% 0px -50% 0px' })
  navLinks.forEach((l) => { const el = document.getElementById(l.id); if (el) io.observe(el) })
})
onBeforeUnmount(() => { io?.disconnect(); window.removeEventListener('keydown', onKey) })
</script>

<template>
  <header class="nav">
    <div class="container nav__row">
      <a href="#inicio" class="nav__brand" @click="close">
        <img src="/images/logo-sm.webp" width="180" height="156" alt="" />
        <span>{{ site.name }}</span>
      </a>

      <nav class="nav__links" aria-label="Secciones">
        <a v-for="l in navLinks" :key="l.id" :href="`#${l.id}`" :class="{ on: current === l.id }" :aria-current="current === l.id ? 'true' : undefined">{{ l.label }}</a>
        <a v-if="instagram" :href="instagram.url" target="_blank" rel="noopener noreferrer">Instagram</a>
      </nav>

      <a class="btn btn--red btn--sm nav__cta" :href="waLink()" target="_blank" rel="noopener noreferrer">
        <Icon name="whatsapp" />Pedir cita
      </a>

      <button class="nav__toggle" :aria-expanded="open" aria-controls="menu" :aria-label="open ? 'Cerrar menú' : 'Abrir menú'" @click="open = !open">
        <Icon :name="open ? 'close' : 'menu'" />
      </button>
    </div>

    <Transition name="drop">
      <div v-if="open" id="menu" class="menu">
        <nav class="container" aria-label="Menú">
          <a v-for="l in navLinks" :key="l.id" :href="`#${l.id}`" :class="{ on: current === l.id }" @click="close">{{ l.label }}</a>
          <a v-if="instagram" :href="instagram.url" target="_blank" rel="noopener noreferrer" @click="close">Instagram</a>
        </nav>
        <div class="container menu__foot">
          <a class="btn btn--red" :href="waLink()" target="_blank" rel="noopener noreferrer" @click="close"><Icon name="whatsapp" />Pedir cita por WhatsApp</a>
          <p>{{ site.location.street }}, {{ site.location.cityLine }}</p>
        </div>
      </div>
    </Transition>
  </header>
</template>

<style scoped>
.nav {
  position: sticky; top: 0; z-index: 50;
  isolation: isolate;

  border-bottom: 1px solid var(--line);
}
/* El desenfoque va en un pseudo-elemento: si va en .nav, el menú fijo queda atrapado dentro */
.nav::before {
  content: ""; position: absolute; inset: 0; z-index: -1;
  background: rgba(10, 10, 10, 0.82);
  -webkit-backdrop-filter: blur(14px) saturate(1.2); backdrop-filter: blur(14px) saturate(1.2);
}
.nav__row { height: var(--nav-h); display: flex; align-items: center; gap: 1rem; }
.nav__brand { display: flex; align-items: center; gap: 0.65rem; min-height: 44px; }
.nav__brand img { width: 38px; }
.nav__brand span { font-family: var(--display); font-weight: 800; font-size: 1.5rem; letter-spacing: -0.005em; line-height: 1; }
.nav__links { display: none; margin-inline: auto; gap: 2.25rem; }
.nav__links a {
  display: inline-flex; align-items: center; min-height: 44px;
  font-size: 0.9rem; font-weight: 500; color: var(--muted); transition: color 0.2s;
}
.nav__links a:hover, .nav__links a.on { color: var(--text); }
.nav__cta { display: none; }
.nav__toggle { margin-left: auto; width: 44px; height: 44px; display: grid; place-items: center; color: var(--muted); }
.nav__toggle svg { width: 24px; height: 24px; }

.menu {
  position: fixed; inset: var(--nav-h) 0 0; background: var(--bg);
  display: flex; flex-direction: column; justify-content: space-between;
  padding-block: 1rem 2rem; overflow-y: auto; overscroll-behavior: contain;
}
.menu nav { display: flex; flex-direction: column; }
.menu nav a {
  font-family: var(--display); font-weight: 800; font-size: 2.6rem; line-height: 1;
  padding-block: 1rem; border-bottom: 1px solid var(--line);
}
.menu nav a.on { color: var(--red); }
.menu__foot { display: grid; gap: 1rem; }
.menu__foot p { color: var(--muted); font-size: 0.9rem; text-align: center; }
.drop-enter-active, .drop-leave-active { transition: opacity 0.25s var(--ease), transform 0.25s var(--ease); }
.drop-enter-from, .drop-leave-to { opacity: 0; transform: translateY(-8px); }

@media (min-width: 900px) {
  .nav__links { display: flex; }
  .nav__cta { display: inline-flex; }
  .nav__toggle, .menu { display: none; }
}
</style>
