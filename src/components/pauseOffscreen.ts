/** Elementos com animação CSS em loop infinito. */
export const LOOP_SELECTOR = '.marquee, .orbit-spin, .orbit-ring, .float-y, .border-glow, .shine, .animate-ping'

/**
 * Pausa as animações em loop enquanto estão fora da tela (classe `offscreen`)
 * e só as solta quando ficam visíveis. Economiza CPU/GPU e bateria.
 */
export function pauseOffscreen(root: ParentNode = document): () => void {
  if (typeof IntersectionObserver === 'undefined') return () => {}
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) e.target.classList.toggle('offscreen', !e.isIntersecting)
    },
    { rootMargin: '80px 0px' },
  )
  root.querySelectorAll(LOOP_SELECTOR).forEach((el) => {
    el.classList.add('offscreen')
    io.observe(el)
  })
  return () => io.disconnect()
}
