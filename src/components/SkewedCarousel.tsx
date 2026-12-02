import { motion, type PanInfo } from 'motion/react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useLayoutEffect, useRef, useState, type ReactNode } from 'react'

type Item = { id: string; image: string }

// degradês da marca, um por card
const tints = [
  'linear-gradient(200deg in oklch, oklch(0.62 0.17 46 / 0.55), oklch(0.21 0.07 272 / 0.92) 70%)',
  'linear-gradient(200deg in oklch, oklch(0.72 0.11 235 / 0.55), oklch(0.21 0.07 272 / 0.92) 70%)',
  'linear-gradient(200deg in oklch, oklch(0.55 0.2 20 / 0.5), oklch(0.21 0.07 272 / 0.92) 70%)',
  'linear-gradient(200deg in oklch, oklch(0.5 0.15 290 / 0.55), oklch(0.21 0.07 272 / 0.92) 70%)',
]

/**
 * Carrossel inclinado: cards em paralelogramo (skew) com degradê da marca;
 * o card endireita no hover/foco. Arraste ou use as setas.
 */
export function SkewedCarousel<T extends Item>({ items, label, renderContent }: { items: T[]; label: string; renderContent: (it: T) => ReactNode }) {
  const wrap = useRef<HTMLDivElement>(null)
  const [index, setIndex] = useState(0)
  const [geo, setGeo] = useState({ card: 320, gap: 20, visible: 1 })

  useLayoutEffect(() => {
    const m = () => {
      const w = wrap.current?.clientWidth ?? 0
      const card = w < 640 ? Math.round(w * 0.78) : 320
      setGeo({ card, gap: 20, visible: Math.max(1, Math.floor((w + 20) / (card + 20))) })
    }
    m()
    window.addEventListener('resize', m)
    return () => window.removeEventListener('resize', m)
  }, [])

  const max = Math.max(0, items.length - geo.visible)
  const go = (i: number) => setIndex(Math.max(0, Math.min(max, i)))
  const onDragEnd = (_: unknown, info: PanInfo) => {
    const step = geo.card + geo.gap
    go(index - Math.round(info.offset.x / step) - (Math.abs(info.velocity.x) > 500 ? Math.sign(info.velocity.x) : 0))
  }

  return (
    <div role="region" aria-roledescription="carrossel" aria-label={label}>
      <div ref={wrap} className="overflow-hidden px-6 py-6">
        <motion.ul
          drag="x"
          dragConstraints={{ left: -max * (geo.card + geo.gap), right: 0 }}
          dragElastic={0.12}
          onDragEnd={onDragEnd}
          animate={{ x: -index * (geo.card + geo.gap) }}
          transition={{ type: 'spring', stiffness: 160, damping: 26 }}
          className="flex cursor-grab active:cursor-grabbing"
          style={{ gap: geo.gap }}
        >
          {items.map((it, i) => (
            <li key={it.id} className="shrink-0" style={{ width: geo.card }}>
              <article className="group relative h-[460px] -skew-x-6 overflow-hidden rounded-[28px] shadow-2xl shadow-ink/20 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] focus-within:skew-x-0 hover:skew-x-0">
                <img
                  src={it.image}
                  alt=""
                  draggable={false}
                  loading="lazy"
                  className="absolute inset-0 size-full scale-125 skew-x-6 object-cover transition-transform duration-700 group-focus-within:skew-x-0 group-hover:scale-110 group-hover:skew-x-0"
                />
                <div className="absolute inset-0" style={{ background: tints[i % tints.length] }} />
                <div className="absolute inset-0 flex skew-x-6 flex-col justify-end p-6 text-white transition-transform duration-500 group-focus-within:skew-x-0 group-hover:skew-x-0">
                  {renderContent(it)}
                </div>
              </article>
            </li>
          ))}
        </motion.ul>
      </div>
      <div className="mx-auto mt-6 flex max-w-6xl justify-end gap-2 px-5">
        <button type="button" aria-label="Anterior" disabled={index === 0} onClick={() => go(index - 1)} className="hairline grid size-11 place-items-center rounded-full bg-white text-navy transition hover:bg-brand-strong hover:text-white disabled:opacity-35">
          <ChevronLeft className="size-5" strokeWidth={2.25} />
        </button>
        <button type="button" aria-label="Próxima" disabled={index >= max} onClick={() => go(index + 1)} className="hairline grid size-11 place-items-center rounded-full bg-white text-navy transition hover:bg-brand-strong hover:text-white disabled:opacity-35">
          <ChevronRight className="size-5" strokeWidth={2.25} />
        </button>
      </div>
    </div>
  )
}
