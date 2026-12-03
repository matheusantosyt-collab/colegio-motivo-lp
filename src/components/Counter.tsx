import { motion, useInView } from 'motion/react'
import { useRef } from 'react'

type Props = { to: number; prefix?: string; suffix?: string; duration?: number; className?: string }

// faixa 0–9 repetida 3×: o dígito dá voltas completas antes de parar
const STRIP = Array.from({ length: 30 }, (_, k) => k % 10)

/**
 * Número em odômetro: cada dígito rola como um contador mecânico, com leve atraso
 * entre eles e desfoque de movimento. Repete toda vez que volta à tela.
 */
export function Counter({ to, prefix = '', suffix = '', duration = 1.8, className }: Props) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { margin: '-40px' })
  const digits = String(to).split('')

  return (
    <span ref={ref} className={className} aria-label={`${prefix}${to}${suffix}`} role="text">
      <span aria-hidden="true" className="inline-flex tabular-nums">
        {prefix}
        {digits.map((d, i) => {
          // o último dígito roda mais voltas (como num odômetro de verdade)
          const target = (i === digits.length - 1 ? 20 : 10) + Number(d)
          return (
            <span key={i} className="relative inline-block h-[1em] overflow-hidden leading-none">
              <motion.span
                className="flex flex-col"
                initial={false}
                animate={inView ? { y: `${-(target / 30) * 100}%`, filter: ['blur(0px)', 'blur(3px)', 'blur(0px)'] } : { y: '0%', filter: 'blur(0px)' }}
                transition={inView ? { duration: duration + i * 0.25, ease: [0.16, 1, 0.3, 1], filter: { duration: duration * 0.7, times: [0, 0.25, 1] } } : { duration: 0 }}
              >
                {STRIP.map((n, k) => (
                  <span key={k} className="block h-[1em] leading-none">
                    {n}
                  </span>
                ))}
              </motion.span>
            </span>
          )
        })}
        {suffix}
      </span>
    </span>
  )
}
