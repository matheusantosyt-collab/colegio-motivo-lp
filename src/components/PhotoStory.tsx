import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'motion/react'
import { ArrowDown, ArrowUp } from 'lucide-react'
import { useRef, useState, type ReactNode } from 'react'

export type StoryItem = { title: string; image: string; text: string; kicker?: string }

/** Qual foto está em cena para um progresso de rolagem 0..1. */
export function storyIndex(progress: number, n: number) {
  if (n <= 1) return 0
  const p = Math.min(1, Math.max(0, progress))
  return Math.min(n - 1, Math.floor(p * n))
}

const ease = [0.22, 1, 0.36, 1] as const
const pad = (i: number) => String(i).padStart(2, '0')

/**
 * Visor editorial (inspirado em portfólios de fotografia): uma foto grande por vez,
 * contador vertical à esquerda e ficha à direita (Nº, título, texto, progresso em segmentos).
 * A seção fica presa na tela e a rolagem troca a foto — a nova sobe cobrindo a anterior.
 */
export function PhotoStory({ items, header, id, className = '' }: { items: StoryItem[]; header: ReactNode; id?: string; className?: string }) {
  const n = items.length
  const ref = useRef<HTMLElement>(null)
  const [active, setActive] = useState(0)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  useMotionValueEvent(scrollYProgress, 'change', (p) => setActive(storyIndex(p, n)))

  // leva a rolagem até o trecho da foto i (segmentos e setas)
  const goTo = (i: number) => {
    setActive(i)
    const el = ref.current
    if (!el) return
    const top = el.getBoundingClientRect().top + window.scrollY
    const run = el.offsetHeight - window.innerHeight
    window.scrollTo({ top: top + ((i + 0.5) / n) * run, behavior: 'smooth' })
  }

  const it = items[active]

  return (
    <section ref={ref} id={id} className={`relative ${className}`} style={{ height: `${100 + (n - 1) * 45}vh` }}>
      <div className="sticky top-0 flex h-dvh flex-col pt-22 pb-6 md:pt-24 md:pb-8">
        {/* cabeçalho compacto: a foto é a protagonista */}
        <div className="story-head">{header}</div>

        <div className="mx-auto mt-6 grid min-h-0 w-full max-w-6xl flex-1 grid-rows-[minmax(0,1fr)_auto] gap-5 px-5 md:mt-8 md:grid-cols-[3rem_minmax(0,1fr)_minmax(0,20rem)] md:grid-rows-1 md:gap-10 md:px-8">
          {/* contador vertical */}
          <div className="hidden flex-col items-center justify-center gap-3 text-sm font-semibold text-heading tabular-nums md:flex" aria-hidden="true">
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.span
                key={active}
                initial={{ y: 14, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -14, opacity: 0 }}
                transition={{ duration: 0.35, ease }}
              >
                {pad(active + 1)}
              </motion.span>
            </AnimatePresence>
            <span className="h-10 w-px bg-current opacity-30" />
            <span className="opacity-50">{pad(n)}</span>
          </div>

          {/* foto: cada nova sobe e cobre a anterior */}
          <div className="relative min-h-0 overflow-hidden rounded-card bg-ink-raised shadow-[var(--card-shadow)]">
            {items.map((s, i) => (
              <motion.img
                key={s.image}
                src={s.image}
                alt={i === active ? s.title : ''}
                aria-hidden={i === active ? undefined : true}
                loading={i < 2 ? 'eager' : 'lazy'}
                draggable={false}
                className="absolute inset-0 size-full object-cover"
                style={{ zIndex: i }}
                initial={false}
                animate={{ clipPath: i <= active ? 'inset(0% 0% 0% 0%)' : 'inset(100% 0% 0% 0%)', scale: i === active ? 1 : 1.08 }}
                transition={{ duration: 0.9, ease }}
              />
            ))}
          </div>

          {/* ficha */}
          <div className="flex flex-col justify-center" aria-live="polite">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={active}
                initial={{ opacity: 0, y: 12, filter: 'blur(6px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                exit={{ opacity: 0, y: -8, filter: 'blur(6px)' }}
                transition={{ duration: 0.35, ease }}
              >
                <p className="text-sm font-semibold text-heading tabular-nums">
                  {pad(active + 1)} de {pad(n)}
                  {it.kicker && <span className="ml-2 font-medium text-fg">· {it.kicker}</span>}
                </p>
                <h3 className="mt-2 text-2xl text-heading md:mt-3 md:text-4xl">{it.title}</h3>
                <p className="mt-2 text-[0.95rem] leading-relaxed text-fg md:mt-4">{it.text}</p>
              </motion.div>
            </AnimatePresence>

            <div className="mt-5 flex items-center gap-4 md:mt-8">
              <div className="flex flex-1 gap-1.5" role="group" aria-label="Escolher foto">
                {items.map((s, i) => (
                  <button
                    key={s.image}
                    type="button"
                    aria-label={`${pad(i + 1)} — ${s.title}`}
                    aria-current={i === active ? 'true' : undefined}
                    onClick={() => goTo(i)}
                    className="group h-6 flex-1"
                  >
                    <span className={`block rounded-full transition-all duration-500 ${i === active ? 'h-[6px] bg-brand ring-2 ring-brand/25' : i < active ? 'h-[3px] bg-heading/50' : 'h-[3px] bg-heading/15 group-hover:bg-heading/35'}`} />
                  </button>
                ))}
              </div>
              {/* no celular os segmentos bastam (as setas ficariam sob o botão de telefone) */}
              <div className="hidden gap-1.5 md:flex">
                <button type="button" aria-label="Foto anterior" title={active === 0 ? 'Você já está na primeira foto' : undefined} disabled={active === 0} onClick={() => goTo(active - 1)} className="grid size-9 place-items-center rounded-full border border-heading/15 text-heading transition hover:bg-heading/10 disabled:opacity-30">
                  <ArrowUp className="size-4" strokeWidth={2.25} />
                </button>
                <button type="button" aria-label="Próxima foto" title={active === n - 1 ? 'Esta é a última foto' : undefined} disabled={active === n - 1} onClick={() => goTo(active + 1)} className="grid size-9 place-items-center rounded-full border border-heading/15 text-heading transition hover:bg-heading/10 disabled:opacity-30">
                  <ArrowDown className="size-4" strokeWidth={2.25} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
