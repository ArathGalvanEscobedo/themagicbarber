/**
 * v-reveal: aparece el elemento al entrar en pantalla.
 * Uso: v-reveal  ·  v-reveal="2" (índice para escalonar, 90 ms cada uno)
 * El contenido es visible por defecto: solo se oculta si el JS está activo
 * y el usuario no pidió reducir el movimiento.
 */
const reduce = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
let io = null

function observer() {
  if (io) return io
  io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return
      en.target.classList.add('is-in')
      io.unobserve(en.target)
    })
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 })
  return io
}

export const reveal = {
  mounted(el, binding) {
    if (reduce) return
    el.classList.add('reveal')
    if (binding.value != null) el.style.setProperty('--reveal-delay', `${Number(binding.value) * 90}ms`)
    observer().observe(el)
  },
  unmounted(el) { io?.unobserve(el) },
}
