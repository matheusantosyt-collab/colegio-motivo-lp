import { motion, useScroll, useTransform } from 'motion/react'
import { useRef } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { Counter } from '../components/Counter'
import { GlowCard } from '../components/GlowCard'
import { OrbitBadge } from '../components/OrbitBadge'
import { Reveal } from '../components/Reveal'
import { SplitText } from '../components/SplitText'

// TODO(revisar): substituir os textos por números confirmados (ano, fonte e autorização).
// O pacote de assets traz as peças "feed-aprovados-ita-2022" e "ing-site-particulares-motivo".
const itens = [
  { icon: 'assets/icones/enem-incone-site-resultados-c9d6753.webp', titulo: 'ENEM', texto: 'Simulados no formato do Enem já a partir do 9º ano.', span: '' },
  { icon: 'assets/icones/ssa-3-incone-site-resultados-35c539e.webp', titulo: 'SSA', texto: 'Simulados no formato do SSA já a partir do 9º ano.', span: '' },
  { icon: 'assets/icones/particular-incone-site-resultados-eaee5d0.webp', titulo: 'Vestibulares', texto: 'Acompanhamento pedagógico e preparação para vestibulares na rotina do Ensino Médio.', span: 'sm:col-span-2' },
]

const enter = (i: number) => ({
  // vira de baixo para cima em 3D, um após o outro
  initial: { opacity: 0, y: 80, rotateX: -28, scale: 0.9, filter: 'blur(8px)' },
  whileInView: { opacity: 1, y: 0, rotateX: 0, scale: 1, filter: 'blur(0px)' },
  viewport: { once: true, margin: '-60px' },
  style: { transformPerspective: 1200, transformOrigin: '50% 100%' },
  transition: { type: 'spring' as const, stiffness: 120, damping: 18, delay: i * 0.12, filter: { duration: 0.6, delay: i * 0.12 } },
})

export function Resultados() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  // palavra de fundo desliza na horizontal e a foto faz paralaxe com a rolagem
  const wordX = useTransform(scrollYProgress, [0, 1], ['-38%', '-62%'])
  const photoY = useTransform(scrollYProgress, [0, 1], ['-8%', '8%'])
  return (
    <section ref={ref} className="theme-dark section relative overflow-hidden bg-resultados text-white">
      {/* palavra gigante de fundo, recortada pela seção */}
      <motion.p
        aria-hidden="true"
        style={{ x: wordX }}
        className="pointer-events-none absolute -bottom-[0.18em] left-1/2 text-[min(22vw,20rem)] leading-none font-extrabold tracking-[-0.05em] whitespace-nowrap text-white/[0.035] select-none"
      >
        preparação
      </motion.p>
      <div className="relative mx-auto max-w-6xl px-5 md:px-8">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <Reveal className="max-w-2xl">
            <div className="flex items-center gap-4">
              <p className="eyebrow text-brand">Resultados</p>
              <motion.span aria-hidden="true" initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 1.2, delay: 0.2, ease: [0.22, 1, 0.36, 1] }} className="h-px w-24 origin-left bg-gradient-to-r from-white/30 to-transparent" />
              <span aria-hidden="true" className="text-xs font-semibold tabular-nums opacity-50">
                05
              </span>
            </div>
            <SplitText className="section-title mt-4 text-white" parts={[['Preparação que '], ['abre portas.', 'text-brand']]} />
          </Reveal>
          <OrbitBadge text="Excelência que dá resultado • 25 anos • " className="w-32 text-white md:w-40">
            <span className="grid place-items-center leading-none">
              <Counter to={25} className="text-4xl font-bold md:text-5xl" />
              <span className="mt-1 text-[0.65rem] font-semibold tracking-[0.2em] uppercase">anos</span>
            </span>
          </OrbitBadge>
        </div>

        {/* bento: destaque com foto (2×2) + três cards de vidro */}
        <div className="mt-8 grid gap-3 sm:grid-cols-2 md:mt-12 lg:grid-cols-4">
          <motion.div {...enter(0)} className="sm:col-span-2 lg:row-span-2">
            <GlowCard className="h-full" innerClassName="min-h-[22rem]">
              <motion.div style={{ y: photoY }} className="absolute -inset-y-[10%] inset-x-0 -z-20">
                <img
                  src="assets/segmentos/turma-pre-ita-ime/pre-ita-card.webp"
                  alt="Estudantes da turma Pré-ITA/IME"
                  className="size-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-105"
                />
              </motion.div>
              <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-ink via-ink/55 to-ink/0" />
              <div className="flex h-full min-h-[22rem] flex-col justify-between p-6 md:p-8">
                <span className="self-start rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-semibold tracking-[0.14em] uppercase backdrop-blur">
                  Unidade Boa Viagem
                </span>
                <div>
                  <span className="grid size-14 place-items-center rounded-full bg-white shadow-[0_0_0_6px_oklch(1_0_0/0.08)]"><img src="assets/icones/medalha-incone-site-resultados-47e167b.webp" alt="" className="size-9 object-contain" /></span>
                  <h3 className="mt-4 text-4xl text-white md:text-5xl">ITA e IME</h3>
                  <p className="mt-2 max-w-sm leading-relaxed text-white/80">Turma Pré-ITA/IME dedicada na unidade Boa Viagem.</p>
                </div>
              </div>
            </GlowCard>
          </motion.div>

          {itens.map((it, i) => (
            <motion.div key={it.titulo} {...enter(i + 1)} className={it.span}>
              <GlowCard className="h-full" innerClassName="p-6 md:p-7">
                {/* sigla gigante como marca d'água */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-2 -bottom-6 -z-10 text-[7rem] leading-none font-extrabold tracking-[-0.05em] text-white/[0.05] transition-transform duration-700 group-hover:-translate-x-3"
                >
                  {it.titulo.slice(0, 4)}
                </span>
                <div className="flex items-start justify-between">
                  <div className="grid size-14 place-items-center rounded-full bg-white shadow-[0_0_0_6px_oklch(1_0_0/0.06)]">
                    <img src={it.icon} alt="" className="size-9 object-contain transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-6" />
                  </div>
                  <ArrowUpRight aria-hidden="true" className="size-5 text-white/40 transition-all duration-500 group-hover:rotate-45 group-hover:text-brand" strokeWidth={2.25} />
                </div>
                <h3 className="mt-6 text-2xl text-white">{it.titulo}</h3>
                <p className="mt-1.5 max-w-md text-sm leading-relaxed text-white/70">{it.texto}</p>
              </GlowCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
