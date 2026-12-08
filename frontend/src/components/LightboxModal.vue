<script setup>
import { ref, computed, onMounted, onBeforeUnmount, nextTick } from 'vue'
import { site } from '../config/site.js'
import { waLink } from '../utils/whatsapp.js'
import Icon from './Icon.vue'

const props = defineProps({ index: { type: Number, required: true } })
const emit = defineEmits(['update:index', 'close'])

const root = ref(null)
const closeBtn = ref(null)
const cut = computed(() => site.cuts[props.index])
let lastFocus = null
let touchX = null

const go = (d) => { const n = site.cuts.length; emit('update:index', (props.index + d + n) % n) }
const close = () => { if (history.state?.lightbox) history.back(); else emit('close') }
const onPop = () => emit('close')
const onKey = (e) => {
  if (e.key === 'Escape') close()
  else if (e.key === 'ArrowRight') go(1)
  else if (e.key === 'ArrowLeft') go(-1)
  else if (e.key === 'Tab') {
    const f = [...root.value.querySelectorAll('button, a[href]')]
    if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus() }
    else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus() }
  }
}
const onTS = (e) => { touchX = e.changedTouches[0].clientX }
const onTE = (e) => {
  if (touchX === null) return
  const dx = e.changedTouches[0].clientX - touchX
  if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1)
  touchX = null
}

onMounted(async () => {
  lastFocus = document.activeElement
  document.documentElement.style.overflow = 'hidden'
  document.getElementById('app')?.setAttribute('inert', '')
  history.pushState({ ...history.state, lightbox: true }, '')
  window.addEventListener('popstate', onPop)
  window.addEventListener('keydown', onKey)
  await nextTick()
  closeBtn.value?.focus()
})
onBeforeUnmount(() => {
  document.documentElement.style.overflow = ''
  document.getElementById('app')?.removeAttribute('inert')
  window.removeEventListener('popstate', onPop)
  window.removeEventListener('keydown', onKey)
  lastFocus?.focus?.()
})
</script>

<template>
  <Teleport to="body">
    <div ref="root" class="lb" role="dialog" aria-modal="true" :aria-label="cut.label" @touchstart.passive="onTS" @touchend.passive="onTE" @click.self="close">
      <div class="lb__top">
        <span class="lb__count">{{ index + 1 }} / {{ site.cuts.length }}</span>
        <button ref="closeBtn" class="lb__icon" aria-label="Cerrar" @click="close"><Icon name="close" /></button>
      </div>

      <Transition name="swap" mode="out-in">
        <img :key="cut.src" class="lb__img" :src="cut.src" :width="cut.w" :height="cut.h" :alt="cut.alt" />
      </Transition>

      <div class="lb__foot">
        <button class="lb__icon" aria-label="Foto anterior" @click="go(-1)"><Icon name="prev" /></button>
        <div class="lb__info">
          <p class="lb__name">{{ cut.label }}</p>
          <a class="btn btn--red" :href="waLink(site.whatsapp.messages.gallery(cut.label))" target="_blank" rel="noopener noreferrer"><Icon name="whatsapp" />Quiero este corte</a>
        </div>
        <button class="lb__icon" aria-label="Foto siguiente" @click="go(1)"><Icon name="next" /></button>
      </div>
    </div>
  </Teleport>
</template>

<style scoped>
.lb {
  position: fixed; inset: 0; z-index: 100; background: #050505;
  display: grid; grid-template-rows: auto minmax(0, 1fr) auto; animation: fade 0.3s var(--ease);
}
.lb__top, .lb__foot { display: flex; align-items: center; justify-content: space-between; gap: 1rem; padding: 0.9rem var(--gutter); }
.lb__foot { padding-bottom: calc(1.1rem + env(safe-area-inset-bottom)); }
.lb__count { color: var(--muted); font-size: 0.9rem; font-variant-numeric: tabular-nums; }
.lb__img { place-self: center; max-width: min(calc(100% - 2 * var(--gutter)), 720px); max-height: 100%; width: auto; height: auto; object-fit: contain; border-radius: var(--r); }
.lb__info { display: grid; justify-items: center; gap: 0.75rem; text-align: center; }
.lb__name { font-family: var(--display); font-weight: 800; font-size: 1.75rem; line-height: 1; }
.lb__icon {
  width: 48px; height: 48px; display: grid; place-items: center; flex: none;
  border: 1px solid var(--line-2); border-radius: 50%; transition: border-color 0.2s, background-color 0.2s;
}
.lb__icon:hover { border-color: rgba(255,255,255,0.45); background: rgba(255,255,255,0.05); }
.lb__icon svg { width: 20px; height: 20px; }
.swap-enter-active, .swap-leave-active { transition: opacity 0.2s var(--ease), transform 0.2s var(--ease); }
.swap-enter-from { opacity: 0; transform: scale(0.98); }
.swap-leave-to { opacity: 0; }
@keyframes fade { from { opacity: 0; } }
</style>
