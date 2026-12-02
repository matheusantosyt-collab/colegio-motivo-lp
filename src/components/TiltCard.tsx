import { motion, useMotionTemplate, useMotionValue, useReducedMotionConfig, useSpring } from 'motion/react'
import type { ReactNode } from 'react'

type Props = { children: ReactNode; className?: string; max?: number; glare?: boolean }

/** Card que inclina em 3D seguindo o ponteiro, com um brilho que acompanha o mouse. */
export function TiltCard({ children, className = '', max = 8, glare = true }: Props) {
  const reduce = useReducedMotionConfig()
  const rx = useSpring(0, { stiffness: 220, damping: 20 })
  const ry = useSpring(0, { stiffness: 220, damping: 20 })
  const gx = useMotionValue(50)
  const gy = useMotionValue(50)
  const glareBg = useMotionTemplate`radial-gradient(420px circle at ${gx}% ${gy}%, rgb(255 255 255 / 0.35), transparent 45%)`

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reduce || e.pointerType !== 'mouse') return
    const r = e.currentTarget.getBoundingClientRect()
    const px = (e.clientX - r.left) / r.width
    const py = (e.clientY - r.top) / r.height
    ry.set((px - 0.5) * max * 2)
    rx.set(-(py - 0.5) * max * 2)
    gx.set(px * 100)
    gy.set(py * 100)
  }
  const onLeave = () => {
    rx.set(0)
    ry.set(0)
  }

  return (
    <div className="h-full [perspective:1000px]">
      <motion.div
        onPointerMove={onMove}
        onPointerLeave={onLeave}
        style={{ rotateX: rx, rotateY: ry, transformStyle: 'preserve-3d' }}
        className={`group/tilt relative h-full ${className}`}
      >
        {children}
        {glare && !reduce && (
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 mix-blend-soft-light transition-opacity duration-300 group-hover/tilt:opacity-100"
            style={{ background: glareBg }}
          />
        )}
      </motion.div>
    </div>
  )
}
