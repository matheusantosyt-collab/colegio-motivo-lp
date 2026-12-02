import { motion, useMotionValueEvent, useScroll, useSpring, useTransform, type MotionValue } from 'motion/react'
import { useEffect, useRef, useState, type ReactNode } from 'react'

type PoseIn = { i: number; n: number; open: number; turn: number; ringR: number; drumR: number }

const lerp = (a: number, b: number, t: number) => a + (b - a) * t
const wrap = (a: number) => Math.atan2(Math.sin(a), Math.cos(a)) // -π..π

/**
 * Posição de cada card: `open` 0 = anel 2D em volta do título; 1 = tambor 3D.
 * `turn` é o índice (fracionário) do card que está de frente.
 */
export function wheelPose({ i, n, open, turn, ringR, drumR }: PoseIn) {
  const ringA = (i / n) * Math.PI * 2 - Math.PI / 2
  const theta = wrap(((i - turn) / n) * Math.PI * 2)
  const facing = (Math.cos(theta) + 1) / 2 // 1 de frente, 0 atrás
  return {
    x: lerp(Math.cos(ringA) * ringR, Math.sin(theta) * drumR, open),
    y: lerp(Math.sin(ringA) * ringR, 0, open),
    z: lerp(0, (Math.cos(theta) - 1) * drumR, open),
    rotateY: lerp(0, (theta * 180) / Math.PI, open),
    scale: lerp(0.62, 1, open),
    opacity: lerp(1, 0.25 + 0.75 * facing, open),
  }
}

type Item = { title: string; image: string }

function Card({ it, i, n, open, turn, dims }: { it: Item; i: number; n: number; open: MotionValue<number>; turn: MotionValue<number>; dims: { w: number; ringR: number; drumR: number } }) {
  const pose = useTransform([open, turn], ([o, t]) => wheelPose({ i, n, open: o as number, turn: t as number, ringR: dims.ringR, drumR: dims.drumR }))
  const x = useTransform(pose, (p) => p.x)
  const y = useTransform(pose, (p) => p.y)
  const z = useTransform(pose, (p) => p.z)
  const rotateY = useTransform(pose, (p) => p.rotateY)
  const scale = useTransform(pose, (p) => p.scale)
  const opacity = useTransform(pose, (p) => p.opacity)
  return (
    <motion.div
      className="absolute top-1/2 left-1/2 overflow-hidden rounded-inner border border-white/10 bg-ink-raised shadow-2xl shadow-black/40"
      style={{ width: dims.w, height: dims.w * 1.3, marginLeft: -dims.w / 2, marginTop: (-dims.w * 1.3) / 2, x, y, z, rotateY, scale, opacity }}
    >
      <img src={it.image} alt={it.title} draggable={false} className="size-full object-cover" />
      <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/90 to-transparent p-3 pt-10 text-sm font-semibold text-white">
        {it.title}
      </span>
    </motion.div>
  )
}

/**
 * "Works wheel": os itens começam em anel ao redor do título; ao rolar, o anel
 * se abre num tambor 3D que gira um item por vez. Seção fixa (sticky) enquanto gira.
 */
export function WorksWheel<T extends Item>({ items, title, renderDetail, id }: { items: T[]; title: ReactNode; renderDetail: (it: T) => ReactNode; id?: string }) {
  const n = items.length
  const ref = useRef<HTMLElement>(null)
  const [dims, setDims] = useState({ w: 220, ringR: 300, drumR: 240 })
  const [active, setActive] = useState(0)

  useEffect(() => {
    const m = () => {
      const vw = window.innerWidth
      const vh = window.innerHeight
      // cards proporcionais à tela (cabem entre o título no topo e o detalhe na base)
      const w = vw < 768 ? 140 : Math.round(Math.min(vw * 0.2, vh * 0.3, 300))
      // anel: cards (escala 0,62) não encostam no menu nem na base da tela
      setDims({ w, ringR: Math.min(vw * 0.36, vh / 2 - w * 1.3 * 0.31 - 56, 360), drumR: w * 1.12 })
    }
    m()
    window.addEventListener('resize', m)
    return () => window.removeEventListener('resize', m)
  }, [])

  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  const openRaw = useTransform(scrollYProgress, [0.03, 0.22], [0, 1], { clamp: true })
  const open = useSpring(openRaw, { stiffness: 120, damping: 24 })
  const turnSnap = useTransform(scrollYProgress, (p) => Math.round(Math.min(1, Math.max(0, (p - 0.26) / 0.7)) * (n - 1)))
  const turn = useSpring(turnSnap, { stiffness: 90, damping: 18 })
  useMotionValueEvent(turnSnap, 'change', (v) => setActive(v))

  const ringTitle = useTransform(open, [0, 0.5], [1, 0])
  const ringTitleScale = useTransform(open, [0, 1], [1, 0.8])
  const topTitle = useTransform(open, [0.4, 1], [0, 1])

  return (
    <section ref={ref} id={id} className="relative bg-ink text-white" style={{ height: `${100 + n * 32}vh` }}>
      <div className="sticky top-0 h-dvh overflow-hidden">
        {/* título no centro do anel */}
        <motion.div style={{ opacity: ringTitle, scale: ringTitleScale }} className="pointer-events-none absolute inset-0 z-10 grid place-items-center px-6 text-center">
          {title}
        </motion.div>

        {/* título no topo quando vira tambor */}
        <motion.div style={{ opacity: topTitle }} className="pointer-events-none absolute inset-x-0 top-[12%] z-10 px-6 text-center">
          {title}
        </motion.div>

        <div className="absolute inset-0 [perspective:1200px]" style={{ transformStyle: 'preserve-3d' }}>
          <div className="absolute inset-0 translate-y-[2%]" style={{ transformStyle: 'preserve-3d' }}>
            {items.map((it, i) => (
              <Card key={it.title} it={it} i={i} n={n} open={open} turn={turn} dims={dims} />
            ))}
          </div>
        </div>

        {/* detalhe do item da vez */}
        <motion.div style={{ opacity: topTitle }} className="absolute inset-x-0 bottom-[7%] z-10 mx-auto max-w-xl px-6 text-center" aria-live="polite">
          {renderDetail(items[active])}
          <div className="mt-5 flex justify-center gap-1.5" aria-hidden="true">
            {items.map((_, i) => (
              <span key={i} className={`h-1.5 rounded-full transition-all duration-500 ${i === active ? 'w-7 bg-brand' : 'w-1.5 bg-white/25'}`} />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
