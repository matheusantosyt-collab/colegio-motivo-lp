import { animate, useInView } from 'motion/react'
import { useEffect, useRef, useState } from 'react'

type Props = { to: number; prefix?: string; suffix?: string; duration?: number; className?: string }

/** Número que conta de 0 até o valor ao entrar na tela. */
export function Counter({ to, prefix = '', suffix = '', duration = 1.8, className }: Props) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: '-40px' })
  const [value, setValue] = useState(0)

  useEffect(() => {
    if (!inView) return
    const controls = animate(0, to, {
      duration,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => setValue(Math.round(v)),
    })
    return () => controls.stop()
  }, [inView, to, duration])

  return (
    <span ref={ref} className={className} aria-label={`${prefix}${to}${suffix}`} role="text">
      <span aria-hidden="true" className="tabular-nums">
        {prefix}
        {value}
        {suffix}
      </span>
    </span>
  )
}
