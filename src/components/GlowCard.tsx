import { motion, useMotionTemplate, useMotionValue, useSpring, useTransform } from 'motion/react'
import type { ReactNode } from 'react'

/**
 * Card "vivo": borda em degradê que gira (laranja → marinho), superfície de vidro,
 * luz que segue o cursor e leve inclinação 3D. Raio interno = externo − 1px de borda.
 */
export function GlowCard({ children, className = '', innerClassName = '', tilt = true }: { children: ReactNode; className?: string; innerClassName?: string; tilt?: boolean }) {
  const mx = useMotionValue(0.5)
  const my = useMotionValue(0.5)
  const rx = useSpring(useTransform(my, [0, 1], [5, -5]), { stiffness: 160, damping: 18 })
  const ry = useSpring(useTransform(mx, [0, 1], [-6, 6]), { stiffness: 160, damping: 18 })
  const px = useTransform(mx, (v) => `${v * 100}%`)
  const py = useTransform(my, (v) => `${v * 100}%`)
  const light = useMotionTemplate`radial-gradient(340px circle at ${px} ${py}, var(--card-light), transparent 65%)`

  return (
    <motion.div
      onPointerMove={(e) => {
        if (e.pointerType !== 'mouse') return
        const r = e.currentTarget.getBoundingClientRect()
        mx.set((e.clientX - r.left) / r.width)
        my.set((e.clientY - r.top) / r.height)
      }}
      onPointerLeave={() => {
        mx.set(0.5)
        my.set(0.5)
      }}
      style={tilt ? { rotateX: rx, rotateY: ry, transformPerspective: 1000 } : undefined}
      className={`glow-card group relative rounded-card p-px ${className}`}
    >
      <div className={`relative isolate h-full overflow-hidden rounded-[27px] bg-[var(--card-bg)] backdrop-blur-xl ${innerClassName}`}>
        <motion.div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 opacity-0 transition-opacity duration-500 group-hover:opacity-100" style={{ background: light }} />
        {children}
      </div>
    </motion.div>
  )
}
