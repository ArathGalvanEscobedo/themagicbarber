<script setup>
import { site, hoursPending, todayHours } from '../config/site.js'
import { waLink } from '../utils/whatsapp.js'
import { ref, onMounted, onBeforeUnmount } from 'vue'
import Icon from './Icon.vue'

const adult = site.services.find((s) => s.name === 'Corte adulto')
const today = todayHours()

/* Paralaje suave de la foto de fondo */
const bg = ref(null)
let raf = 0
const onScroll = () => {
  cancelAnimationFrame(raf)
  raf = requestAnimationFrame(() => {
    const y = Math.min(window.scrollY, window.innerHeight)
    if (bg.value) bg.value.style.transform = `translate3d(0, ${y * 0.3}px, 0)`
  })
}
onMounted(() => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  window.addEventListener('scroll', onScroll, { passive: true })
})
onBeforeUnmount(() => window.removeEventListener('scroll', onScroll))
</script>

<template>
  <section id="inicio" class="hero" aria-labelledby="hero-title">
    <div ref="bg" class="hero__bg" aria-hidden="true">
      <img src="/images/corte-1.webp" width="612" height="563" alt="" fetchpriority="high" />
    </div>

    <div class="container hero__grid">
      <div class="hero__copy">
        <h1 id="hero-title" class="hero__title enter-title">The Magic<br />Barber</h1>
        <p class="hero__text enter" style="--d: 350ms">{{ site.hero.text }}</p>
        <div class="hero__actions enter" style="--d: 480ms">
          <a class="btn btn--red" :href="waLink()" target="_blank" rel="noopener noreferrer"><Icon name="whatsapp" />Pedir cita</a>
          <a class="btn btn--ghost" href="#trabajos"><Icon name="images" />Ver trabajos</a>
        </div>
      </div>

      <aside class="ticket enter" style="--d: 620ms" aria-label="Citas por WhatsApp">
        <div class="ticket__head">
          <img src="/images/logo-sm.webp" width="180" height="156" alt="" />
          <div>
            <p class="ticket__name">{{ site.name }}</p>
            <p class="ticket__sub">Citas por WhatsApp</p>
          </div>
        </div>
        <div class="ticket__cut" aria-hidden="true"></div>
        <p class="ticket__label">Escríbenos al</p>
        <p class="ticket__phone">{{ site.whatsapp.display }}</p>
        <p class="ticket__note">Manda mensaje, aparta tu hora y llega directo a tu corte.</p>
        <a class="btn btn--red ticket__btn" :href="waLink()" target="_blank" rel="noopener noreferrer"><Icon name="whatsapp" />Apartar mi cita</a>
        <div class="ticket__pole" aria-hidden="true"></div>
      </aside>
    </div>

    <div class="strip enter" style="--d: 760ms">
      <div class="container strip__row">
        <div class="strip__item">
          <Icon name="clock" />
          <div>
            <p class="strip__k">{{ hoursPending ? "Horario" : "Horario de hoy" }}</p>
            <a v-if="hoursPending" class="strip__v strip__link" :href="waLink(site.whatsapp.messages.hours)" target="_blank" rel="noopener noreferrer">Pregunta el de hoy</a>
            <a v-else class="strip__v strip__link" href="#ubicacion">{{ today ? today.time : "Ver horario" }}</a>
          </div>
        </div>
        <div class="strip__item">
          <Icon name="chat" />
          <div>
            <p class="strip__k">Citas</p>
            <a class="strip__v strip__link" :href="waLink()" target="_blank" rel="noopener noreferrer">WhatsApp {{ site.whatsapp.display }}</a>
          </div>
        </div>
        <div class="strip__item">
          <Icon name="tag" />
          <div>
            <p class="strip__k">Corte adulto</p>
            <a class="strip__v strip__link" href="#precios">{{ adult?.price }}</a>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.hero { position: relative; overflow: hidden; isolation: isolate; }
.hero__bg { position: absolute; inset: 0 0 -20% 0; z-index: -1; will-change: transform; }
.hero__bg img {
  position: absolute; right: 0; top: 0; height: 100%; width: min(100%, 980px);
  object-fit: cover; object-position: 60% 40%;
  filter: grayscale(0.35) brightness(0.42) blur(1.5px); transform: scale(1.04);
}
.hero__bg::after {
  content: ''; position: absolute; inset: 0;
  background:
    linear-gradient(90deg, var(--bg) 0%, rgba(10,10,10,0.92) 30%, rgba(10,10,10,0.45) 65%, rgba(10,10,10,0.6) 100%),
    linear-gradient(0deg, var(--bg) 0%, transparent 35%);
}

.hero__grid {
  display: grid; gap: 3rem; align-items: center;
  padding-block: clamp(3.5rem, 9vw, 6.5rem) clamp(3rem, 7vw, 5.5rem);
}
@media (min-width: 1000px) { .hero__grid { grid-template-columns: minmax(0, 1fr) 21rem; } }

/* Título metálico con los filos rojo y azul del logo */
.hero__title {
  font-family: var(--display); font-weight: 900;
  font-size: clamp(4.4rem, 15vw, 10.5rem); line-height: 0.84; letter-spacing: -0.015em;
  background: var(--metal); -webkit-background-clip: text; background-clip: text; color: transparent;
  filter: drop-shadow(-0.035em -0.02em 0 var(--red)) drop-shadow(0.035em 0.02em 0 var(--blue));
  padding: 0.04em 0.06em 0.06em; margin-left: -0.06em;
  animation: title-in 1.1s var(--ease) 0.1s both;
}
@keyframes title-in {
  from { opacity: 0; transform: translateY(14px); filter: drop-shadow(0 0 0 var(--red)) drop-shadow(0 0 0 var(--blue)); }
}
.hero__text { margin-top: 1.5rem; max-width: 36ch; font-size: clamp(1.0625rem, 2.2vw, 1.25rem); color: #d4d4d4; line-height: 1.6; }
.hero__actions { display: flex; flex-wrap: wrap; gap: 0.75rem; margin-top: 2rem; }
@media (max-width: 559px) { .hero__actions .btn { flex: 1 1 100%; } }

/* Boleto de cita */
.ticket {
  position: relative; display: none;
  background: linear-gradient(180deg, #181818, #111);
  border: 1px solid var(--line-2); border-radius: var(--r-lg);
  padding: 1.5rem 1.5rem 1.25rem;
  box-shadow: 0 30px 60px -20px rgba(0, 0, 0, 0.8);
  rotate: -2deg;
}
@media (min-width: 1000px) { .ticket { display: block; } }
.ticket.enter { animation: enter 1s var(--ease) var(--d) both, float 6s ease-in-out 1.8s infinite; }
@keyframes float { 50% { translate: 0 -10px; } }
.ticket__head { display: flex; align-items: center; gap: 0.75rem; }
.ticket__head img { width: 40px; }
.ticket__name { font-family: var(--display); font-weight: 800; font-size: 1.35rem; line-height: 1; }
.ticket__sub { font-size: 0.8rem; color: var(--muted); }
.ticket__cut { position: relative; margin: 1.25rem -1.5rem; border-top: 1px dashed var(--line-2); }
.ticket__cut::before, .ticket__cut::after {
  content: ''; position: absolute; top: -9px; width: 18px; height: 18px; border-radius: 50%;
  background: var(--bg); border: 1px solid var(--line-2);
}
.ticket__cut::before { left: -9px; clip-path: inset(0 0 0 50%); }
.ticket__cut::after { right: -9px; clip-path: inset(0 50% 0 0); }
.ticket__label { font-size: 0.85rem; color: var(--muted); }
.ticket__phone { font-family: var(--display); font-weight: 900; font-size: 3.1rem; line-height: 1; margin-top: 0.2rem; white-space: nowrap; }
.ticket__note { font-size: 0.85rem; color: var(--muted); margin-top: 0.5rem; }
.ticket__btn { width: 100%; margin-top: 1.25rem; }
.ticket__pole { height: 5px; border-radius: 3px; margin-top: 1rem; background: var(--pole); animation: pole-run 1.6s linear infinite; }

/* Franja de datos */
.strip { border-block: 1px solid var(--line); background: var(--bg); }
.strip__row { display: grid; }
@media (min-width: 720px) { .strip__row { grid-template-columns: repeat(3, 1fr); } }
.strip__item { display: flex; align-items: center; gap: 1rem; padding: 1.1rem 0; }
.strip__item + .strip__item { border-top: 1px solid var(--line); }
@media (min-width: 720px) {
  .strip__item { justify-content: center; padding: 1.25rem 1rem; }
  .strip__item + .strip__item { border-top: 0; border-left: 1px solid var(--line); }
}
.strip__item > svg { width: 20px; height: 20px; color: var(--muted); flex: none; }
.strip__item:nth-child(2) > svg { color: var(--blue); }
.strip__k { font-size: 0.8rem; color: var(--muted); }
.strip__v { font-weight: 700; }
.strip__link:hover { text-decoration: underline; text-decoration-color: var(--red); text-underline-offset: 0.25em; }
</style>
