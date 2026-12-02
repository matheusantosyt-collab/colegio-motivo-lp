import { Sparkle } from 'lucide-react'

type Props = {
  items: string[]
  reverse?: boolean
  speed?: number // segundos por volta
  className?: string
  itemClassName?: string
}

/** Faixa infinita de palavras, com laterais esmaecidas. Pausa no hover e com reduced-motion. */
export function Marquee({ items, reverse, speed = 32, className = '', itemClassName = '' }: Props) {
  const track = (copy: boolean) => (
    <ul
      data-marquee-track
      aria-hidden={copy ? 'true' : undefined}
      className="marquee-track flex shrink-0 items-center gap-8 pr-8"
      style={{ animationDuration: `${speed}s`, animationDirection: reverse ? 'reverse' : 'normal' }}
    >
      {items.map((t) => (
        <li key={t} className={`flex items-center gap-8 whitespace-nowrap ${itemClassName}`}>
          {t}
          <Sparkle className="size-[0.55em] shrink-0 fill-current opacity-70" strokeWidth={1.5} />
        </li>
      ))}
    </ul>
  )
  return (
    <div className={`marquee edge-fade group flex overflow-hidden ${className}`}>
      {track(false)}
      {track(true)}
    </div>
  )
}
