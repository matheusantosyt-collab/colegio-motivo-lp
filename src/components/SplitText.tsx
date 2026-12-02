import { motion } from 'motion/react'
import { Fragment } from 'react'

type Part = [text: string, className?: string]
type Props = {
  parts: Part[]
  as?: 'h1' | 'h2' | 'p'
  className?: string
  delay?: number
  stagger?: number
  /** anima ao montar (hero) em vez de ao entrar na tela */
  onMount?: boolean
  id?: string
}

const tags = { h1: motion.h1, h2: motion.h2, p: motion.p }

/** Título que surge palavra por palavra: sobe de trás de uma máscara com desfoque. */
export function SplitText({ parts, as = 'h2', className, delay = 0, stagger = 0.06, onMount, id }: Props) {
  const Tag = tags[as]
  let i = 0

  const trigger = onMount ? { animate: 'show' } : { whileInView: 'show', viewport: { once: true, margin: '-60px' } }

  return (
    <Tag id={id} className={className} initial="hidden" {...trigger}>
      {parts.map(([text, cls], p) => (
        <span key={p} className={cls}>
          {text.split(/(\s+)/).map((w, k) => {
            if (!w) return null
            if (/^\s+$/.test(w)) return <Fragment key={k}> </Fragment>
            const idx = i++
            return (
              <span key={k} className="inline-block overflow-hidden pb-[0.12em] -mb-[0.12em] align-bottom">
                <motion.span
                  className="inline-block will-change-transform"
                  variants={{
                    hidden: { y: '105%', rotate: 4, opacity: 0, filter: 'blur(8px)' },
                    show: {
                      y: '0%',
                      rotate: 0,
                      opacity: 1,
                      filter: 'blur(0px)',
                      transition: { duration: 0.75, delay: delay + idx * stagger, ease: [0.22, 1, 0.36, 1] },
                    },
                  }}
                >
                  {w}
                </motion.span>
              </span>
            )
          })}
        </span>
      ))}
    </Tag>
  )
}
