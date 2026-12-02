import { motion, useReducedMotionConfig, useSpring } from 'motion/react'
import type { ReactNode } from 'react'

/** Aproxima levemente o conteúdo do cursor (botões magnéticos). */
export function Magnetic({ children, strength = 0.3, className = '' }: { children: ReactNode; strength?: number; className?: string }) {
  const reduce = useReducedMotionConfig()
  const x = useSpring(0, { stiffness: 250, damping: 15, mass: 0.4 })
  const y = useSpring(0, { stiffness: 250, damping: 15, mass: 0.4 })
  return (
    <motion.div
      className={`inline-block ${className}`}
      style={{ x, y }}
      onPointerMove={(e) => {
        if (reduce || e.pointerType !== 'mouse') return
        const r = e.currentTarget.getBoundingClientRect()
        x.set((e.clientX - (r.left + r.width / 2)) * strength)
        y.set((e.clientY - (r.top + r.height / 2)) * strength)
      }}
      onPointerLeave={() => {
        x.set(0)
        y.set(0)
      }}
    >
      {children}
    </motion.div>
  )
}
