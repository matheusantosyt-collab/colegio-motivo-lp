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

/** Card com holofote que segue o mouse. */
function FactCard({ icon: Icon, n, unit, small, i }: Fact & { i: number }) {
  const x = useMotionValue(-200)
  const y = useMotionValue(-200)
  const bg = useMotionTemplate`radial-gradient(260px circle at ${x}px ${y}px, oklch(0.72 0.17 50 / 0.16), transparent 70%)`
  return (
    <motion.li
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect()
        x.set(e.clientX - r.left)
        y.set(e.clientY - r.top)
      }}
      onPointerLeave={() => {
        x.set(-200)
        y.set(-200)
      }}
      className="group relative overflow-hidden rounded-[22px] bg-sand/60 px-5 py-5"
    >
      <motion.div className="pointer-events-none absolute inset-0" style={{ background: bg }} aria-hidden="true" />
      <Icon className="relative size-5 text-brand-ink transition-transform duration-500 group-hover:scale-125 group-hover:rotate-12" strokeWidth={2.25} />
      <p className="relative mt-3 flex items-baseline gap-1.5 text-ink">
        <Counter to={n} className="text-4xl font-bold tracking-tight md:text-5xl" />
        <span className="text-lg font-semibold">{unit}</span>
      </p>
      <p className="relative mt-0.5 text-sm leading-snug text-text">{small}</p>
    </motion.li>
  )
}

export function Facts() {
  return (
    <section aria-label="O Motivo em números" className="relative z-10 -mt-px overflow-x-clip bg-cream">
      <div className="mx-auto max-w-6xl -translate-y-10 px-5 md:px-8">
        <ul className="hairline grid grid-cols-2 gap-1.5 rounded-[28px] bg-white p-1.5 shadow-xl shadow-ink/5 md:grid-cols-4">
          {facts.map((f, i) => (
            <FactCard key={f.unit} {...f} i={i} />
          ))}
        </ul>
      </div>

      {/* faixa dupla inclinada */}
      <div className="relative py-6" aria-hidden="true">
        <div className="-rotate-2 bg-navy py-3.5 text-white shadow-xl shadow-navy/20">
          <Marquee
            items={['Educação Infantil', 'Anos Iniciais', 'Anos Finais', 'Ensino Médio', 'Pré-ITA/IME', 'Programa de Bolsas 2027']}
            itemClassName="text-xl font-bold md:text-[1.75rem]"
            speed={38}
          />
        </div>
        <div className="mt-[-6px] rotate-1 bg-brand-strong py-3 text-white">
          <Marquee
            items={['Bilíngue', 'Integral', 'Escolinhas', 'LIV', 'Simulação ONU', 'Noite da Poesia', 'Motivo Cultural']}
            itemClassName="text-base font-semibold md:text-xl"
            reverse
            speed={30}
          />
        </div>
      </div>
    </section>
  )
}
