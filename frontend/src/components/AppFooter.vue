<script setup>
import { site } from '../config/site.js'
import { waLink } from '../utils/whatsapp.js'
import Icon from './Icon.vue'

const year = new Date().getFullYear()
const socials = site.social.filter((s) => s.url)
</script>

<template>
  <footer class="footer">
    <div class="footer__pole" aria-hidden="true"></div>
    <div class="container footer__row">
      <a href="#inicio" class="footer__brand">
        <img src="/images/logo-sm.webp" width="180" height="156" alt="" loading="lazy" />
        <span>
          <span class="footer__name">{{ site.name }}</span>
          <span class="footer__addr">{{ site.location.street }}, {{ site.city }}</span>
        </span>
      </a>
      <nav class="footer__links" aria-label="Contacto y redes">
        <a :href="waLink()" target="_blank" rel="noopener noreferrer"><Icon name="whatsapp" />WhatsApp {{ site.whatsapp.display }}</a>
        <a v-for="s in socials" :key="s.name" :href="s.url" target="_blank" rel="noopener noreferrer"><Icon v-if="s.name === 'Instagram'" name="instagram" />{{ s.name }}</a>
        <a :href="site.location.mapsUrl" target="_blank" rel="noopener noreferrer"><Icon name="pin" />Google Maps</a>
      </nav>
    </div>
    <p class="container footer__legal">© {{ year }} {{ site.name }}. {{ site.city }}.</p>
  </footer>
</template>

<style scoped>
.footer { background: var(--bg); }
.footer__pole { height: 4px; background: var(--pole); opacity: 0.85; animation: pole-run 2.4s linear infinite; }
.footer__row { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 1.5rem; padding-block: 2.5rem 1.5rem; }
.footer__brand { display: flex; align-items: center; gap: 0.85rem; }
.footer__brand img { width: 44px; }
.footer__brand > span { display: grid; }
.footer__name { font-family: var(--display); font-weight: 800; font-size: 1.6rem; line-height: 1; }
.footer__addr { font-size: 0.85rem; color: var(--muted); }
.footer__links { display: flex; flex-wrap: wrap; gap: 0 1.5rem; }
.footer__links a { display: inline-flex; align-items: center; gap: 0.45rem; min-height: 44px; font-size: 0.9rem; color: var(--muted); transition: color 0.2s; }
.footer__links a:hover { color: var(--text); }
.footer__links svg { width: 16px; height: 16px; }
.footer__legal { padding-bottom: calc(2rem + 72px); font-size: 0.8rem; color: var(--muted); }
@media (min-width: 900px) { .footer__legal { padding-bottom: 2rem; } }
</style>
