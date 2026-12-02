import { motion, useMotionTemplate, useMotionValue } from 'motion/react'
import { Building2, GraduationCap, MapPin, Sparkles, type LucideIcon } from 'lucide-react'
import { Counter } from '../components/Counter'
import { Marquee } from '../components/Marquee'

type Fact = { icon: LucideIcon; n: number; unit: string; small: string }

const facts: Fact[] = [
  { icon: Sparkles, n: 25, unit: 'anos', small: 'de história, desde 2001' },
  { icon: Building2, n: 4, unit: 'unidades', small: 'Boa Viagem, Casa Forte, Caruaru e Petrolina' },
  { icon: MapPin, n: 3, unit: 'cidades', small: 'Recife, Caruaru e Petrolina' },
  { icon: GraduationCap, n: 5, unit: 'etapas', small: 'da Educação Infantil ao Pré-ITA/IME' },
]

const temas = [
  'Educação Infantil',
  'Anos Iniciais',
  'Anos Finais',
  'Ensino Médio',
  'Pré-ITA/IME',
  'Bilíngue',
  'Integral',
  'Escolinhas',
  'LIV',
  'Simulação ONU',
  'Noite da Poesia',
  'Motivo Cultural',
]

/** Um número da faixa, com luz laranja que segue o mouse. */
function FactItem({ icon: Icon, n, unit, small, i }: Fact & { i: number }) {
  const x = useMotionValue(-300)
  const y = useMotionValue(-300)
  const bg = useMotionTemplate`radial-gradient(220px circle at ${x}px ${y}px, oklch(0.69 0.17 50 / 0.16), transparent 70%)`
  return (
    <motion.li
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect()
        x.set(e.clientX - r.left)
        y.set(e.clientY - r.top)
      }}
      onPointerLeave={() => {
        x.set(-300)
        y.set(-300)
      }}
      className="group relative border-white/10 px-5 py-8 max-md:even:border-l max-md:[&:nth-child(n+3)]:border-t md:px-8 md:py-12 md:[&:nth-child(n+2)]:border-l"
    >
      <motion.div className="pointer-events-none absolute inset-0" style={{ background: bg }} aria-hidden="true" />
      <Icon className="relative size-5 text-brand transition-transform duration-500 group-hover:scale-125 group-hover:rotate-12" strokeWidth={2.25} />
      <p className="relative mt-4 flex items-baseline gap-2">
        <Counter to={n} className="text-5xl font-extrabold tracking-tight text-white md:text-6xl" />
        <span className="text-lg font-semibold text-brand">{unit}</span>
      </p>
      <p className="relative mt-1.5 max-w-[16rem] text-sm leading-snug text-white/65">{small}</p>
    </motion.li>
  )
}

/**
 * Números do Motivo: continua o hero como um segundo cartão escuro em degradê
 * marinho, com o letreiro de etapas e programas integrado na base.
 */
export function Facts() {
  return (
    <section aria-label="O Motivo em números" className="relative z-10 px-[18px] pt-3 pb-16 md:pb-20">
      <div
        className="hairline-light grain relative isolate overflow-hidden rounded-card text-white"
        style={{
          background:
            'radial-gradient(55% 90% at 100% 0% in oklab, oklch(0.69 0.17 50 / 0.18), transparent), radial-gradient(50% 80% at 0% 100% in oklab, oklch(0.45 0.15 272 / 0.5), transparent), linear-gradient(180deg in oklab, var(--color-navy-deep), var(--color-ink))',
        }}
      >
        <ul className="mx-auto grid max-w-6xl grid-cols-2 md:grid-cols-4 md:px-3">
          {facts.map((f, i) => (
            <FactItem key={f.unit} {...f} i={i} />
          ))}
        </ul>

        <div className="border-t border-white/10 py-5 md:py-6" aria-hidden="true">
          <Marquee
            items={temas}
            itemClassName="text-lg font-semibold text-white/80 md:text-2xl [&_svg]:text-brand [&_svg]:opacity-100"
            speed={60}
          />
        </div>
      </div>
    </section>
  )
}
