import { SplitText } from '../components/SplitText'
import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Plus } from 'lucide-react'
import { Reveal } from '../components/Reveal'

// TODO(revisar): textos de apoio redigidos para a LP; validar com a coordenação pedagógica.
const pilares = [
  {
    titulo: 'Acolhimento',
    texto: 'Desde a Educação Infantil, brincadeiras, descobertas e experiências em grupo ajudam a criança a construir autonomia.',
    img: 'assets/institucional/acolhimento-8ae90de.webp',
  },
  {
    titulo: 'Proposta pedagógica',
    texto: 'Leitura, escrita e matemática ganham sentido em situações que convidam a investigar e resolver problemas, etapa por etapa.',
    img: 'assets/institucional/nossa-missao-proposta-pedagogica-5f53a39.webp',
  },
  {
    titulo: 'Protagonismo',
    texto: 'Eventos como a Simulação ONU, a Noite da Poesia e o Motivo Cultural abrem espaço para o aluno se posicionar.',
    img: 'assets/institucional/protagonismo-bec7374.webp',
  },
  {
    titulo: 'Ética e convivência',
    texto: 'O Laboratório Inteligência de Vida trabalha emoções e relações no dia a dia, junto com valores construídos em família.',
    img: 'assets/institucional/etica-09987c1.webp',
  },
]

export function Proposta() {
  const [ativo, setAtivo] = useState(0)

  return (
    <section className="bg-cream px-5 pt-6 pb-24 md:pb-32">
      <div className="mx-auto max-w-6xl">
        <Reveal className="max-w-2xl">
          <p className="eyebrow text-brand-ink">Por que o Motivo</p>
          <SplitText
            className="section-title mt-3"
            parts={[['Há 25 anos acompanhando cada etapa, '], ['do primeiro dia ao vestibular.', 'text-navy']]}
          />
        </Reveal>

        <Reveal delay={0.1} className="mt-12">
          <div className="hairline grid gap-2 rounded-[32px] bg-white p-2 md:grid-cols-[1.05fr_1fr]">
            {/* raio interno = 32 - 8 = 24 */}
            <div className="relative aspect-[4/3] overflow-hidden rounded-[24px] bg-sand md:aspect-auto">
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.img
                  key={pilares[ativo].img}
                  src={pilares[ativo].img}
                  alt=""
                  className="absolute inset-0 size-full object-cover"
                  initial={{ clipPath: 'circle(0% at 85% 15%)', scale: 1.12 }}
                  animate={{ clipPath: 'circle(150% at 85% 15%)', scale: 1 }}
                  exit={{ opacity: 0, transition: { delay: 0.5 } }}
                  transition={{ duration: 0.9, ease: [0.65, 0, 0.35, 1] }}
                />
              </AnimatePresence>
            </div>

            <ul className="flex flex-col gap-1.5 p-2 md:p-4">
              {pilares.map((p, i) => {
                const open = i === ativo
                return (
                  <li key={p.titulo} className={`rounded-[20px] transition-colors ${open ? 'bg-brand-soft/50' : 'hover:bg-sand/70'}`}>
                    <button
                      type="button"
                      aria-expanded={open}
                      onClick={() => setAtivo(i)}
                      className="flex w-full items-center gap-4 px-5 py-4 text-left"
                    >
                      <span className={`w-8 font-mono text-sm tabular-nums transition-colors ${open ? 'text-brand-ink' : 'text-text/50'}`}>0{i + 1}</span>
                      <span className={`flex-1 text-lg font-semibold transition-transform duration-300 ${open ? 'translate-x-1 text-ink' : 'text-text'}`}>{p.titulo}</span>
                      <span
                        className={`grid size-8 place-items-center rounded-full transition duration-300 ${
                          open ? 'rotate-45 bg-brand text-white' : 'bg-sand text-navy'
                        }`}
                      >
                        <Plus className="size-4" strokeWidth={2.5} />
                      </span>
                    </button>
                    <AnimatePresence initial={false}>
                      {open && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                          className="overflow-hidden"
                        >
                          <p className="px-5 pb-5 text-[0.95rem] leading-relaxed">{p.texto}</p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </li>
                )
              })}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
