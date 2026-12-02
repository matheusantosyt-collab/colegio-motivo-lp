import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotionConfig, useScroll, useSpring, useTransform } from 'motion/react'
import { Plus } from 'lucide-react'
import { Carousel } from '../components/Carousel'
import { Reveal } from '../components/Reveal'
import { SplitText } from '../components/SplitText'
import { content } from '../content'

type Programa = (typeof content.programas)[number]

function useMedia(query: string) {
  const [match, setMatch] = useState(false)
  useEffect(() => {
    if (typeof window.matchMedia !== 'function') return
    const m = window.matchMedia(query)
    setMatch(m.matches)
    const on = () => setMatch(m.matches)
    m.addEventListener('change', on)
    return () => m.removeEventListener('change', on)
  }, [query])
  return match
}

function ProgramaCard({ p, i, wide }: { p: Programa; i: number; wide?: boolean }) {
  const [open, setOpen] = useState(false)
  return (
    <li className={`shrink-0 snap-start ${wide ? 'w-[340px] lg:w-[380px]' : 'w-[78vw] max-w-[300px]'}`}>
      <article className="group hairline-light relative aspect-[3/4] overflow-hidden rounded-[28px] bg-ink-raised">
        <img
          src={p.imagem}
          alt=""
          loading="lazy"
          className="absolute inset-0 size-full object-cover transition duration-[1.2s] ease-out group-hover:scale-110"
        />
        <div
          className="absolute inset-0 transition-opacity duration-500"
          style={{ background: 'linear-gradient(180deg in oklch, transparent 30%, oklch(0.21 0.07 272 / 0.94) 85%)' }}
        />
        <span className="absolute top-4 left-4 font-mono text-xs font-semibold text-white/80 tabular-nums">
          0{i + 1}
        </span>
        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-ink/80 backdrop-blur-md"
            />
          )}
        </AnimatePresence>
        <div className="absolute inset-x-0 bottom-0 p-5">
          {/* no desktop a descrição sobe no hover; no toque, abre no "+" */}
          <p
            className={`mb-4 text-[0.95rem] leading-relaxed text-white/90 transition-all duration-500 ${
              open ? 'max-h-60 opacity-100' : 'max-h-0 opacity-0 md:group-hover:max-h-60 md:group-hover:opacity-100'
            } overflow-hidden`}
          >
            {p.descricao}
          </p>
          <div className="flex items-end justify-between gap-3">
            <h3 className="text-xl leading-tight text-white">{p.nome}</h3>
            <button
              type="button"
              aria-expanded={open}
              aria-label={open ? `Fechar detalhes de ${p.nome}` : `Ver detalhes de ${p.nome}`}
              onClick={() => setOpen((v) => !v)}
              className={`grid size-10 shrink-0 place-items-center rounded-full border text-white transition duration-300 ${
                open ? 'rotate-45 border-brand bg-brand-strong' : 'border-white/40 hover:bg-white/15 md:group-hover:rotate-90'
              }`}
            >
              <Plus className="size-5" strokeWidth={2.25} />
            </button>
          </div>
        </div>
      </article>
    </li>
  )
}

const Title = () => (
  <>
    <p className="eyebrow text-brand">Programas</p>
    <SplitText
      className="section-title mt-3 max-w-xl text-white"
      parts={[['Muito além da '], ['sala de aula.', 'text-brand']]}
    />
    <p className="mt-4 max-w-sm text-white/70">Inglês, esporte, cultura e educação socioemocional no dia a dia.</p>
  </>
)

/** Desktop: a rolagem vertical move a faixa de cards na horizontal (seção fixa). */
function HorizontalScroll() {
  const section = useRef<HTMLElement>(null)
  const track = useRef<HTMLUListElement>(null)
  const [distance, setDistance] = useState(0)

  useLayoutEffect(() => {
    const measure = () => {
      const t = track.current
      if (t) setDistance(Math.max(0, t.scrollWidth - window.innerWidth + 48))
    }
    measure()
    window.addEventListener('resize', measure)
    return () => window.removeEventListener('resize', measure)
  }, [])

  const { scrollYProgress } = useScroll({ target: section, offset: ['start start', 'end end'] })
  const x = useSpring(useTransform(scrollYProgress, [0, 1], [0, -distance]), { stiffness: 120, damping: 30, mass: 0.4 })
  const ghostX = useTransform(scrollYProgress, [0, 1], ['10%', '-30%'])
  const bar = useTransform(scrollYProgress, [0, 1], [0, 1])

  return (
    <section ref={section} id="programas" className="relative bg-ink text-white" style={{ height: `calc(100vh + ${distance}px)` }}>
      <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden">
        {/* palavra gigante vazada ao fundo */}
        <motion.p
          aria-hidden="true"
          style={{ x: ghostX }}
          className="text-outline pointer-events-none absolute top-1/2 left-0 -translate-y-1/2 text-[22vw] leading-none font-bold whitespace-nowrap opacity-30 select-none"
        >
          programas motivo
        </motion.p>

        <motion.ul ref={track} style={{ x }} className="relative flex items-center gap-5 pr-12 pl-[max(1.25rem,calc((100vw-72rem)/2+1.25rem))]">
          <li className="w-[min(420px,36vw)] shrink-0 pr-6">
            <Title />
          </li>
          {content.programas.map((p, i) => (
            <ProgramaCard key={p.nome} p={p} i={i} wide />
          ))}
        </motion.ul>

        <div className="absolute inset-x-0 bottom-10 mx-auto h-[3px] w-[min(72rem,calc(100%-2.5rem))] overflow-hidden rounded-full bg-white/10">
          <motion.div className="h-full origin-left rounded-full bg-brand" style={{ scaleX: bar }} />
        </div>
      </div>
    </section>
  )
}

export function Programas() {
  const desktop = useMedia('(min-width: 768px)')
  const reduce = useReducedMotionConfig()
  if (desktop && !reduce) return <HorizontalScroll />

  return (
    <section id="programas" className="bg-ink py-24 text-white md:py-28">
      <Reveal className="mx-auto max-w-6xl px-5">
        <Title />
      </Reveal>
      <Reveal delay={0.1}>
        <Carousel label="Programas" tone="dark" className="mt-12">
          {content.programas.map((p, i) => (
            <ProgramaCard key={p.nome} p={p} i={i} />
          ))}
        </Carousel>
      </Reveal>
    </section>
  )
}
