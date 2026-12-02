import { motion, useScroll, useSpring } from 'motion/react'

/** Barra fina no topo que mostra quanto da página já foi lida. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 24, restDelta: 0.001 })
  return (
    <motion.div
      aria-hidden="true"
      className="fixed inset-x-0 top-0 z-[60] h-[3px] origin-left"
      style={{ scaleX, background: 'linear-gradient(90deg in oklch, var(--color-sky), var(--color-brand), var(--color-brand-strong))' }}
    />
  )
}
