import { motion, type PanInfo } from 'motion/react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useLayoutEffect, useRef, useState, type ReactNode } from 'react'

type Props<T> = {
  items: T[]
  label: string
  renderItem: (item: T, active: boolean, index: number) => ReactNode
  tone?: 'light' | 'dark'
  /** índice inicial (padrão: primeiro) */
  start?: number
}

/**
 * Carrossel "warp": o card do centro fica reto e em destaque; os laterais
 * se curvam em perspectiva 3D, como páginas dobrando para trás.
 */
export function WarpCarousel<T>({ items, label, renderItem, tone = 'light', start = 0 }: Props<T>) {
  const [active, setActive] = useState(start)
  const wrap = useRef<HTMLDivElement>(null)
  const [cardW, setCardW] = useState(340)

  useLayoutEffect(() => {
    const measure = () => setCardW(Math.min(340, (wrap.current?.clientWidth ?? 400) * 0.74))
    measure()
    window.addEventListener('resize', measure)
    return () => window.removeEventListener('resize', measure)
  }, [])

  const go = (i: number) => setActive(Math.max(0, Math.min(items.length - 1, i)))
  const spacing = cardW * 0.78

  const onPanEnd = (_: unknown, info: PanInfo) => {
    if (info.offset.x < -50 || info.velocity.x < -400) go(active + 1)
    else if (info.offset.x > 50 || info.velocity.x > 400) go(active - 1)
  }

  const btn =
    tone === 'dark'
      ? 'hairline-light bg-ink-raised text-white hover:bg-white/15'
      : 'hairline bg-white text-navy hover:bg-brand-strong hover:text-white'

  return (
    <div
      ref={wrap}
      role="region"
      aria-roledescription="carrossel"
      aria-label={label}
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight') go(active + 1)
        if (e.key === 'ArrowLeft') go(active - 1)
      }}
      className="relative outline-none"
    >
      <motion.div
        onPanEnd={onPanEnd}
        className="grid touch-pan-y place-items-center [perspective:1400px]"
        style={{ transformStyle: 'preserve-3d' }}
      >
        {items.map((it, i) => {
          const off = i - active
          const abs = Math.abs(off)
          const isActive = off === 0
          return (
            <motion.div
              key={i}
              role="group"
              aria-roledescription="slide"
              aria-label={`${i + 1} de ${items.length}`}
              aria-current={isActive ? 'true' : undefined}
              onClickCapture={(e) => {
                if (!isActive) {
                  e.preventDefault()
                  e.stopPropagation()
                  go(i)
                }
              }}
              className={`col-start-1 row-start-1 ${isActive ? '' : 'cursor-pointer'}`}
              style={{ width: cardW, zIndex: 20 - abs, transformOrigin: off < 0 ? 'right center' : off > 0 ? 'left center' : 'center' }}
              animate={{
                x: off * spacing,
                rotateY: Math.max(-58, Math.min(58, -off * 42)),
                z: -abs * 140,
                scale: isActive ? 1 : 0.9,
                opacity: abs > 2 ? 0 : 1,
                filter: isActive ? 'brightness(1) blur(0px)' : `brightness(${1 - abs * 0.12}) blur(${abs > 1 ? 1.5 : 0}px)`,
              }}
              transition={{ type: 'spring', stiffness: 170, damping: 24, mass: 0.9 }}
            >
              {renderItem(it, isActive, i)}
            </motion.div>
          )
        })}
      </motion.div>

      <div className="mx-auto mt-10 flex max-w-6xl items-center justify-center gap-4 px-5">
        <button type="button" aria-label="Anterior" disabled={active === 0} onClick={() => go(active - 1)} className={`grid size-11 place-items-center rounded-full transition disabled:opacity-35 ${btn}`}>
          <ChevronLeft className="size-5" strokeWidth={2.25} />
        </button>
        <div className="flex gap-1.5" aria-hidden="true">
          {items.map((_, i) => (
            <span
              key={i}
              className={`h-1.5 rounded-full transition-all duration-500 ${i === active ? 'w-7 bg-ink' : 'w-1.5 bg-ink/25'}`}
            />
          ))}
        </div>
        <button type="button" aria-label="Próxima" disabled={active === items.length - 1} onClick={() => go(active + 1)} className={`grid size-11 place-items-center rounded-full transition disabled:opacity-35 ${btn}`}>
          <ChevronRight className="size-5" strokeWidth={2.25} />
        </button>
      </div>
    </div>
  )
}
