import { AnimatePresence, motion } from 'motion/react'
import { Check, ChevronLeft, ChevronRight } from 'lucide-react'
import { useLayoutEffect, useRef, useState, type ReactNode } from 'react'

type Item = { id: string; title: string; image: string; hue?: number }

type Props<T extends Item> = {
  items: T[]
  label: string
  renderDetail: (item: T, index: number) => ReactNode
}

/**
 * Faixa de cards em 3D: o card em foco fica reto e na frente; os outros se inclinam
 * em direção a ele e recuam com a distância. O foco segue o ponteiro, o clique, as setas e o teclado.
 */
export function PerspectiveGallery<T extends Item>({ items, label, renderDetail }: Props<T>) {
  const [active, setActive] = useState(0)
  const strip = useRef<HTMLDivElement>(null)
  const [w, setW] = useState({ on: 300, off: 120 })

  // larguras que preenchem exatamente a coluna de conteúdo (alinha com o título, simétrico)
  useLayoutEffect(() => {
    const m = () => {
      const el = strip.current
      const cs = el ? getComputedStyle(el) : null
      const total = el && cs ? el.clientWidth - (parseFloat(cs.paddingLeft) || 0) - (parseFloat(cs.paddingRight) || 0) : 1000
      const gap = window.innerWidth >= 768 ? 12 : 8
      const on = Math.min(360, Math.max(150, total * 0.34))
      const off = Math.min(200, Math.max(34, (total - on - gap * (items.length - 1)) / (items.length - 1)))
      setW({ on, off })
    }
    m()
    window.addEventListener('resize', m)
    return () => window.removeEventListener('resize', m)
  }, [items.length])
  const go = (i: number) => {
    if (Number.isFinite(i)) setActive(Math.max(0, Math.min(items.length - 1, i)))
  }

  return (
    <div
      role="region"
      aria-label={label}
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight') go(active + 1)
        if (e.key === 'ArrowLeft') go(active - 1)
      }}
      className="outline-none"
    >
      <div
        ref={strip}
        onPointerMove={(e) => {
          if (e.pointerType !== 'mouse' || !strip.current) return
          const r = strip.current.getBoundingClientRect()
          if (r.width <= 0) return
          go(Math.floor(((e.clientX - r.left) / r.width) * items.length))
        }}
        className="mx-auto flex max-w-6xl items-center justify-center gap-2 px-5 md:px-8 [perspective:1100px] md:gap-3"
        style={{ transformStyle: 'preserve-3d' }}
      >
        {items.map((it, i) => {
          const d = i - active
          const abs = Math.abs(d)
          const on = d === 0
          return (
            <motion.button
              key={it.id}
              type="button"
              aria-label={it.title}
              aria-pressed={on}
              onClick={() => go(i)}
              style={{ height: w.on * 1.25 }}
              className={`relative shrink-0 overflow-hidden rounded-inner bg-ink-raised shadow-xl shadow-ink/25 outline-none focus-visible:ring-4 focus-visible:ring-brand ${on ? 'ring-[3px] ring-brand' : ''}`}
              animate={{
                width: on ? w.on : w.off,
                rotateY: on ? 0 : d < 0 ? Math.min(38, 18 + abs * 6) : -Math.min(38, 18 + abs * 6),
                z: -abs * 90,
                y: abs * 10,
                opacity: abs > 3 ? 0.3 : 1,
              }}
              transition={{ type: 'spring', stiffness: 200, damping: 26 }}
            >
              <img src={it.image} alt="" draggable={false} className="absolute inset-0 size-full object-cover" />
              <span
                className="absolute inset-0 transition-opacity duration-500"
                style={{
                  background: `linear-gradient(180deg in oklch, transparent 35%, oklch(0.25 0.12 ${it.hue ?? 272} / 0.9))`,
                  opacity: on ? 1 : 0.85,
                }}
              />
              {!on && <span className="absolute inset-0 bg-ink/30" />}
              <span className="absolute top-3 left-3 text-[0.7rem] font-semibold text-white/90 tabular-nums">
                0{i + 1}
              </span>
              {/* selecionada: cor + borda + ✓ (não depende só da cor) */}
              {on && (
                <span aria-hidden="true" className="absolute top-2.5 right-2.5 grid size-7 place-items-center rounded-full bg-brand text-white shadow-md">
                  <Check className="size-4" strokeWidth={3} />
                </span>
              )}
              <span
                className={`absolute inset-x-3 bottom-3 text-left leading-tight font-semibold text-white transition-all duration-500 ${
                  on ? 'text-lg md:text-xl' : 'text-[0.7rem] md:text-sm'
                }`}
              >
                {it.title}
              </span>
            </motion.button>
          )
        })}
      </div>

      <div className="mx-auto mt-8 flex max-w-6xl flex-col items-center gap-6 px-5 md:px-8">
        <div className="relative min-h-[120px] w-full">
          <AnimatePresence mode="wait">
            <motion.div
              key={items[active].id}
              initial={{ opacity: 0, y: 16, filter: 'blur(6px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              exit={{ opacity: 0, y: -10, filter: 'blur(6px)' }}
              transition={{ duration: 0.35 }}
            >
              {renderDetail(items[active], active)}
            </motion.div>
          </AnimatePresence>
        </div>
        <div className="flex items-center gap-4">
          <button
            type="button"
            aria-label="Anterior"
            title={active === 0 ? 'Você já está na primeira etapa' : undefined}
            disabled={active === 0}
            onClick={() => go(active - 1)}
            className="hairline grid size-11 place-items-center rounded-full bg-white text-navy transition hover:bg-brand-strong hover:text-white disabled:opacity-35"
          >
            <ChevronLeft className="size-5" strokeWidth={2.25} />
          </button>
          <span className="text-sm font-semibold text-heading/80 tabular-nums">
            {active + 1} de {items.length}
          </span>
          <button
            type="button"
            aria-label="Próxima"
            title={active === items.length - 1 ? 'Esta é a última etapa' : undefined}
            disabled={active === items.length - 1}
            onClick={() => go(active + 1)}
            className="hairline grid size-11 place-items-center rounded-full bg-white text-navy transition hover:bg-brand-strong hover:text-white disabled:opacity-35"
          >
            <ChevronRight className="size-5" strokeWidth={2.25} />
          </button>
        </div>
      </div>
    </div>
  )
}
