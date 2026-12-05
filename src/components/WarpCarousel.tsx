import { animate, motion, useInView, useMotionValue, useTransform, type MotionValue, type PanInfo } from 'motion/react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useEffect, useLayoutEffect, useRef, useState } from 'react'

export type WarpItem = { src: string; legenda: string }

/** Distância circular do card i até a posição p (fracionária), em -n/2..n/2. */
export function warpOffset(i: number, p: number, n: number) {
  let d = (((i - p) % n) + n) % n
  if (d > n / 2) d -= n
  return d
}

type Geo = { w: number; h: number; persp: number; r: number; step: number }

function WarpCard({ it, i, n, pos, geo, onPick }: { it: WarpItem; i: number; n: number; pos: MotionValue<number>; geo: Geo; onPick: (i: number) => void }) {
  const off = useTransform(pos, (p) => warpOffset(i, p, n))
  // a câmera fica dentro do arco: os laterais chegam mais perto e "abrem" como numa grande-angular
  const transform = useTransform(off, (o) => `rotateY(${o * geo.step}deg) translateZ(${-geo.r}px)`)
  const opacity = useTransform(off, (o) => (Math.abs(o) > 2.6 ? 0 : 1))
  const filter = useTransform(off, (o) => `brightness(${1 - Math.min(Math.abs(o), 2) * 0.12})`)
  // franja colorida nos laterais (laranja/azul da marca), como aberração de lente
  const shadow = useTransform(off, (o) => {
    const a = Math.min(Math.abs(o), 1.5) / 1.5
    const s = Math.sign(o) || 1
    return `${-s * 18 * a}px 0 40px oklch(0.69 0.17 50 / ${0.55 * a}), ${s * 18 * a}px 0 40px oklch(0.55 0.18 262 / ${0.55 * a}), 0 30px 60px -20px oklch(0.21 0.07 272 / 0.45)`
  })
  const z = useTransform(off, (o) => 100 - Math.round(Math.abs(o) * 10))

  return (
    <motion.figure
      className="absolute top-1/2 left-1/2 cursor-pointer overflow-hidden rounded-card bg-ink-raised"
      style={{ width: geo.w, height: geo.h, marginLeft: -geo.w / 2, marginTop: -geo.h / 2, transform, opacity, filter, boxShadow: shadow, zIndex: z, backfaceVisibility: 'hidden' }}
      onClick={() => onPick(i)}
    >
      <img src={it.src} alt={it.legenda} loading="lazy" draggable={false} className="size-full object-cover" />
      <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/85 to-transparent p-4 pt-12 text-sm font-semibold text-white">
        {it.legenda}
      </figcaption>
    </motion.figure>
  )
}

/**
 * Warp carousel: fotos num arco 3D visto por dentro. O card do centro fica reto; os
 * laterais se curvam e se abrem para as bordas, com franja de cor e brilhos acima/abaixo.
 * Gira sozinho quando visível; arraste, clique ou use as setas.
 */
export function WarpCarousel({ items, label }: { items: WarpItem[]; label: string }) {
  const n = items.length
  const wrap = useRef<HTMLDivElement>(null)
  const inView = useInView(wrap, { amount: 0.4 })
  const pos = useMotionValue(0)
  const [active, setActive] = useState(0)
  const [hold, setHold] = useState(false)
  const [geo, setGeo] = useState<Geo>({ w: 300, h: 400, persp: 700, r: 900, step: 34 })

  useLayoutEffect(() => {
    const m = () => {
      const vw = wrap.current?.clientWidth ?? 1200
      // raio ≈ 1,12 × perspectiva: o central aparece a ~0,9 do tamanho e os laterais crescem rumo às bordas
      const w = Math.round(Math.min(460, vw * 0.62))
      const persp = Math.round(Math.max(420, vw * 0.55))
      setGeo({ w, h: Math.round(w * 1.3), persp, r: Math.round(persp * 1.12), step: vw < 640 ? 40 : 34 })
    }
    m()
    window.addEventListener('resize', m)
    return () => window.removeEventListener('resize', m)
  }, [])

  const go = (target: number) => {
    setActive(((Math.round(target) % n) + n) % n)
    animate(pos, Math.round(target), { type: 'spring', stiffness: 120, damping: 22 })
  }

  // gira sozinho só quando está na tela e ninguém está interagindo
  useEffect(() => {
    if (!inView || hold) return
    const t = window.setInterval(() => go(Math.round(pos.get()) + 1), 3200)
    return () => window.clearInterval(t)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView, hold])

  const start = useRef(0)
  const onPan = (_: unknown, info: PanInfo) => pos.set(start.current - info.offset.x / (geo.w * 0.9))
  const onPanEnd = (_: unknown, info: PanInfo) => go(pos.get() - info.velocity.x / 2500)

  return (
    <div
      ref={wrap}
      role="region"
      aria-roledescription="carrossel"
      aria-label={label}
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight') go(Math.round(pos.get()) + 1)
        if (e.key === 'ArrowLeft') go(Math.round(pos.get()) - 1)
      }}
      onPointerEnter={() => setHold(true)}
      onPointerLeave={() => setHold(false)}
      className="relative outline-none"
    >
      {/* brilhos acima e abaixo do card central */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 mx-auto h-16 w-[60%] rounded-[50%] bg-brand/35 blur-3xl" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-16 mx-auto h-16 w-[60%] rounded-[50%] bg-navy/35 blur-3xl" />

      <motion.div
        onPanStart={() => {
          start.current = pos.get()
          setHold(true)
        }}
        onPan={onPan}
        onPanEnd={onPanEnd}
        className="relative touch-pan-y overflow-hidden select-none"
        style={{ height: geo.h + 60, perspective: geo.persp }}
      >
        {/* a cena começa na posição da câmera: o centro do arco */}
        <div className="absolute inset-0" style={{ transformStyle: 'preserve-3d', transform: `translateZ(${geo.persp}px)` }}>
          {items.map((it, i) => (
            <WarpCard key={it.src} it={it} i={i} n={n} pos={pos} geo={geo} onPick={(k) => go(Math.round(pos.get()) + warpOffset(k, pos.get(), n))} />
          ))}
        </div>
      </motion.div>

      <div className="mt-6 flex items-center justify-center gap-4">
        <button type="button" aria-label="Foto anterior" onClick={() => go(Math.round(pos.get()) - 1)} className="hairline grid size-11 place-items-center rounded-full bg-white text-navy transition hover:bg-brand-strong hover:text-white">
          <ChevronLeft className="size-5" strokeWidth={2.25} />
        </button>
        <p className="min-w-40 text-center text-sm font-semibold text-heading" aria-live="polite">
          {items[active].legenda}
        </p>

        <button type="button" aria-label="Próxima foto" onClick={() => go(Math.round(pos.get()) + 1)} className="hairline grid size-11 place-items-center rounded-full bg-white text-navy transition hover:bg-brand-strong hover:text-white">
          <ChevronRight className="size-5" strokeWidth={2.25} />
        </button>
      </div>
      <p className="mt-2 text-center text-xs font-semibold text-heading/60 tabular-nums" aria-hidden="true">
        {active + 1} de {items.length}
      </p>
    </div>
  )
}
