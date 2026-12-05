import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useState } from 'react'
import { Titulo } from '../Titulo'

// TODO(revisar): textos de apoio redigidos para a LP; validar com a coordenação pedagógica.
export const pilares = [
  {
    title: 'Acolhimento',
    tag: 'Educação Infantil',
    text: 'Desde a Educação Infantil, brincadeiras, descobertas e experiências em grupo ajudam a criança a construir autonomia.',
    image: 'assets/institucional/acolhimento-8ae90de.webp',
  },
  {
    title: 'Proposta pedagógica',
    tag: 'Etapa por etapa',
    text: 'Leitura, escrita e matemática ganham sentido em situações que convidam a investigar e resolver problemas, etapa por etapa.',
    image: 'assets/institucional/nossa-missao-proposta-pedagogica-5f53a39.webp',
  },
  {
    title: 'Protagonismo',
    tag: 'Eventos e projetos',
    text: 'Eventos como a Simulação ONU, a Noite da Poesia e o Motivo Cultural abrem espaço para o aluno se posicionar.',
    image: 'assets/institucional/protagonismo-bec7374.webp',
  },
  {
    title: 'Ética e convivência',
    tag: 'LIV',
    text: 'O Laboratório Inteligência de Vida trabalha emoções e relações no dia a dia, junto com valores construídos em família.',
    image: 'assets/institucional/etica-09987c1.webp',
  },
]

const ease = [0.22, 1, 0.36, 1] as const
const TEMPO = 7 // segundos por pilar quando ninguém está interagindo

export function Escola() {
  const [ativo, setAtivo] = useState(0)
  const [pausa, setPausa] = useState(false)

  useEffect(() => {
    if (pausa) return
    const t = setTimeout(() => setAtivo((a) => (a + 1) % pilares.length), TEMPO * 1000)
    return () => clearTimeout(t)
  }, [ativo, pausa])

  return (
    <div className="mx-auto grid h-full w-full max-w-7xl grid-rows-[auto_minmax(0,1fr)_auto] gap-3 px-4 md:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)] md:grid-rows-[auto_minmax(0,1fr)] md:gap-x-12 md:gap-y-6 md:px-10">
      <Titulo eyebrow="Por que o Motivo" className="md:col-start-1">
        Uma escola que forma <span className="text-brand">por inteiro.</span>
      </Titulo>

      {/* foto: a nova sobe e cobre a anterior */}
      <div className="relative min-h-0 overflow-hidden rounded-card bg-ink-raised shadow-2xl md:col-start-2 md:row-span-2 md:row-start-1">
        {pilares.map((p, i) => (
          <motion.img
            key={p.image}
            src={p.image}
            alt={i === ativo ? p.title : ''}
            aria-hidden={i === ativo ? undefined : true}
            className="absolute inset-0 size-full object-cover"
            style={{ zIndex: i === ativo ? 2 : 1 }}
            initial={false}
            animate={{ clipPath: i === ativo ? 'inset(0% 0% 0% 0%)' : 'inset(100% 0% 0% 0%)', scale: i === ativo ? 1 : 1.1 }}
            transition={{ duration: 0.9, ease }}
          />
        ))}
        <div aria-hidden="true" className="absolute inset-0 z-[3] bg-gradient-to-t from-ink/70 via-transparent to-transparent" />
        <AnimatePresence mode="wait">
          <motion.p
            key={ativo}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            className="glass absolute bottom-4 left-4 z-[4] rounded-full px-3.5 py-1.5 text-xs font-semibold text-white"
          >
            {pilares[ativo].tag}
          </motion.p>
        </AnimatePresence>
      </div>

      {/* pilares em sanfona, com barra de tempo no ativo */}
      <ul className="flex flex-col justify-end gap-1.5 md:col-start-1 md:row-start-2 md:justify-center md:gap-2" onPointerEnter={() => setPausa(true)} onPointerLeave={() => setPausa(false)}>
        {pilares.map((p, i) => {
          const on = i === ativo
          return (
            <li key={p.title}>
              <button
                type="button"
                aria-expanded={on}
                onClick={() => setAtivo(i)}
                className={`relative w-full overflow-hidden rounded-2xl border px-4 py-2 text-left text-sm transition-colors md:px-5 md:py-3.5 md:text-base ${on ? 'glass border-brand/60' : 'border-white/10 hover:border-white/25'}`}
              >
                <span className="flex items-center gap-3">
                  <span className={`text-xs font-semibold tabular-nums ${on ? 'text-brand' : 'text-white/40'}`}>0{i + 1}</span>
                  <span className={`font-bold ${on ? 'text-white md:text-lg' : 'text-white/75'}`}>{p.title}</span>
                </span>
                <AnimatePresence initial={false}>
                  {on && (
                    <motion.span
                      className="block overflow-hidden"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.4, ease }}
                    >
                      <span className="block pt-1.5 pl-8 text-sm leading-relaxed text-white/75 md:text-[0.95rem]">{p.text}</span>
                    </motion.span>
                  )}
                </AnimatePresence>
                {on && (
                  <motion.span
                    key={`${ativo}-${pausa}`}
                    aria-hidden="true"
                    className="absolute bottom-0 left-0 h-[3px] w-full origin-left bg-brand"
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: pausa ? 0 : 1 }}
                    transition={{ duration: pausa ? 0.2 : TEMPO, ease: 'linear' }}
                  />
                )}
              </button>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
