import { motion } from 'motion/react'
import { ArrowRight, FileText } from 'lucide-react'
import { Counter } from '../../components/Counter'
import { EnrollButton } from '../../components/EnrollContext'
import { content } from '../../content'

const ease = [0.22, 1, 0.36, 1] as const
const up = (delay: number) => ({
  initial: { opacity: 0, y: 20, filter: 'blur(8px)' },
  animate: { opacity: 1, y: 0, filter: 'blur(0px)' },
  transition: { duration: 0.8, delay, ease },
})

const fatos = [
  { n: 25, u: 'anos', d: 'desde 2001' },
  { n: 4, u: 'unidades', d: 'em Pernambuco' },
  { n: 3, u: 'cidades', d: 'Recife, Caruaru, Petrolina' },
  { n: 5, u: 'etapas', d: 'do Infantil ao Pré-ITA' },
]

export function Inicio({ ir }: { ir: (id: string) => void }) {
  return (
    <div className="mx-auto grid h-full w-full max-w-7xl grid-rows-[minmax(0,1fr)_auto] gap-3 px-4 md:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] md:grid-rows-1 md:gap-8 md:px-10">
      {/* texto */}
      <div className="order-2 flex flex-col justify-center pb-2 md:order-1 md:pb-0">
        <motion.p {...up(0.05)} className="eyebrow">Inscrições 2027</motion.p>
        <h1 className="hero-title mt-3 md:mt-[2vh]">
          {['Programa', 'de Bolsas'].map((w, i) => (
            <span key={w} className="block overflow-hidden pb-[0.08em]">
              <motion.span
                className={`block ${i ? 'text-brand' : ''}`}
                initial={{ y: '105%' }}
                animate={{ y: '0%' }}
                transition={{ duration: 0.9, delay: 0.1 + i * 0.1, ease }}
              >
                {w}
              </motion.span>
            </span>
          ))}
        </h1>
        <motion.p {...up(0.35)} className="mt-3 max-w-md text-[0.95rem] leading-relaxed md:mt-[2vh] md:text-lg">
          Da Educação Infantil ao Ensino Médio, em Recife, Caruaru e Petrolina. Garanta a vaga do seu filho para 2027.
        </motion.p>
        <motion.div {...up(0.45)} className="mt-4 flex flex-wrap items-center gap-2 md:mt-[3vh] md:gap-3">
          <EnrollButton className="btn-brand group">
            Quero me inscrever
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" strokeWidth={2.5} />
          </EnrollButton>
          <a href={content.edital} target="_blank" rel="noopener noreferrer" className="btn-glass">
            <FileText className="size-4" strokeWidth={2.25} /> Edital
          </a>
          <button type="button" onClick={() => ir('etapas')} className="hidden px-2 text-sm font-semibold text-white/70 underline-offset-4 hover:text-white hover:underline lg:inline">
            Ver etapas de ensino
          </button>
        </motion.div>

        {/* números */}
        <motion.ul {...up(0.55)} className="mt-5 grid grid-cols-4 border-t border-white/10 pt-4 md:mt-[4vh] md:pt-[2.5vh]">
          {fatos.map((f, i) => (
            <li key={f.u} className={`min-w-0 ${i ? 'border-l border-white/10 pl-3 md:pl-5' : ''}`}>
              <p className="flex items-baseline gap-1">
                <Counter to={f.n} className="text-[clamp(1.5rem,4.2vh,2.75rem)] leading-none font-extrabold text-white" />
              </p>
              <p className="mt-1 text-[0.7rem] font-semibold text-brand md:text-sm">{f.u}</p>
              <p className="hidden text-xs leading-snug text-white/55 md:tall:block">{f.d}</p>
            </li>
          ))}
        </motion.ul>
      </div>

      {/* alunos sobre a palavra gigante */}
      <div className="relative order-1 min-h-0 md:order-2">
        <div aria-hidden="true" className="absolute inset-0 flex items-center justify-center">
          <motion.div
            className="aspect-square h-[78%] max-h-full rounded-full"
            style={{ background: 'radial-gradient(closest-side in oklch, oklch(0.69 0.17 50 / 0.55), oklch(0.45 0.16 272 / 0.25) 60%, transparent)' }}
            initial={{ scale: 0.6, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1.4, ease }}
          />
        </div>
        <p
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-[6%] text-center text-[clamp(3.5rem,min(16vh,8vw),11rem)] leading-none whitespace-nowrap font-extrabold tracking-[-0.05em] text-white/[0.07] select-none"
        >
          {'MOTIVO'.split('').map((ch, i) => (
            <motion.span key={i} className="inline-block" initial={{ y: 60, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.9, delay: 0.1 + i * 0.06, ease }}>
              {ch}
            </motion.span>
          ))}
        </p>
        <motion.img
          src="assets/campanha-2027/alunos-motivo-a827357.png"
          alt="Dois estudantes do Colégio Motivo sorrindo, de uniforme"
          width={862}
          height={744}
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.2, ease }}
          className="absolute inset-x-0 bottom-0 mx-auto h-full w-auto max-w-full object-contain object-bottom drop-shadow-[0_40px_60px_oklch(0.21_0.07_272/0.6)]"
        />
        {/* selo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8, rotate: -8 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 0.8, delay: 0.8, ease }}
          className="glass absolute right-0 bottom-[8%] hidden rounded-2xl px-4 py-3 md:block"
        >
          <p className="text-xs font-semibold tracking-[0.16em] text-brand uppercase">Unidades</p>
          <p className="mt-0.5 text-sm font-semibold text-white">Recife · Caruaru · Petrolina</p>
        </motion.div>
      </div>
    </div>
  )
}
