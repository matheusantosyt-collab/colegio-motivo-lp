import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'

type Props = {
  children: ReactNode
  label: string
  tone?: 'light' | 'dark'
  className?: string
}

/** Trilho com scroll-snap, setas e laterais esmaecidas. */
export function Carousel({ children, label, tone = 'light', className = '' }: Props) {
  const track = useRef<HTMLUListElement>(null)
  const [edges, setEdges] = useState({ start: true, end: false })

  const update = useCallback(() => {
    const el = track.current
    if (!el) return
    setEdges({ start: el.scrollLeft < 8, end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 8 })
  }, [])

  useEffect(() => {
    update()
    window.addEventListener('resize', update)
    return () => window.removeEventListener('resize', update)
  }, [update])

  const go = (dir: 1 | -1) => {
    const el = track.current
    if (!el) return
    const card = el.querySelector('li')
    el.scrollBy({ left: dir * ((card?.clientWidth ?? 320) + 16), behavior: 'smooth' })
  }

  const btn =
    tone === 'dark'
      ? 'hairline-light bg-ink-raised text-white hover:bg-white/15'
      : 'hairline bg-white text-navy hover:bg-brand hover:text-white'

  return (
    <div className={className} role="region" aria-roledescription="carrossel" aria-label={label}>
      <ul
        ref={track}
        onScroll={update}
        className="edge-fade no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-5 px-5 pb-2 md:scroll-px-[max(1.25rem,calc((100vw-72rem)/2+1.25rem))] md:px-[max(1.25rem,calc((100vw-72rem)/2+1.25rem))]"
      >
        {children}
      </ul>
      <div className="mx-auto mt-6 flex max-w-6xl justify-end gap-2 px-5">
        <button type="button" aria-label="Anterior" disabled={edges.start} onClick={() => go(-1)} className={`grid size-11 place-items-center rounded-full transition disabled:opacity-35 ${btn}`}>
          <ChevronLeft className="size-5" strokeWidth={2.25} />
        </button>
        <button type="button" aria-label="Próximo" disabled={edges.end} onClick={() => go(1)} className={`grid size-11 place-items-center rounded-full transition disabled:opacity-35 ${btn}`}>
          <ChevronRight className="size-5" strokeWidth={2.25} />
        </button>
      </div>
    </div>
  )
}
