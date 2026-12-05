import { AnimatePresence, motion } from 'motion/react'
import { Check } from 'lucide-react'
import { useState } from 'react'
import { content } from '../../content'
import { Titulo } from '../Titulo'

const ease = [0.22, 1, 0.36, 1] as const
const curto = (n: string) => n.replace('Laboratório Inteligência de Vida (LIV)', 'LIV').replace('Projetos pedagógicos', 'Projetos')

/** Mosaico 3×2 de programas; o escolhido ganha destaque e a ficha ao lado. */
export function Programas() {
  const [ativo, setAtivo] = useState(0)
  const ps = content.programas
  const p = ps[ativo]

  return (
    <div className="mx-auto grid h-full w-full max-w-7xl grid-rows-[auto_minmax(0,1fr)_auto] gap-3 px-4 md:grid-cols-[minmax(0,0.85fr)_minmax(0,1.6fr)] md:grid-rows-[auto_minmax(0,1fr)] md:gap-x-12 md:gap-y-6 md:px-10">
      <Titulo eyebrow="Programas">
        Muito além da <span className="text-brand">sala de aula.</span>
      </Titulo>

      <ul className="grid min-h-0 grid-cols-3 grid-rows-2 gap-1.5 md:col-start-2 md:row-span-2 md:row-start-1 md:gap-3" aria-label="Programas">
        {ps.map((it, i) => {
          const on = i === ativo
          return (
            <motion.li
              key={it.nome}
              className="relative min-h-0 overflow-hidden rounded-[18px] md:rounded-card"
              initial={{ opacity: 0, scale: 0.9, rotateX: -15 }}
              animate={{ opacity: 1, scale: 1, rotateX: 0 }}
              transition={{ duration: 0.6, delay: 0.08 + i * 0.06, ease }}
              style={{ transformPerspective: 900 }}
            >
              <button
                type="button"
                aria-pressed={on}
                onClick={() => setAtivo(i)}
                onPointerEnter={(e) => e.pointerType === 'mouse' && setAtivo(i)}
                className={`group absolute inset-0 size-full text-left outline-none focus-visible:ring-4 focus-visible:ring-brand ${on ? 'ring-[3px] ring-brand ring-inset' : ''}`}
              >
                <img src={it.imagem} alt="" draggable={false} className={`absolute inset-0 -z-10 size-full object-cover transition duration-700 ${on ? 'scale-105' : 'group-hover:scale-105'}`} />
                <span aria-hidden="true" className={`absolute inset-0 -z-10 bg-gradient-to-t transition-opacity duration-500 from-ink/90 via-ink/20 to-transparent ${on ? 'opacity-100' : 'opacity-80'}`} />
                {on && (
                  <span aria-hidden="true" className="absolute top-2 right-2 grid size-6 place-items-center rounded-full bg-brand text-white shadow-md md:top-3 md:right-3 md:size-7">
                    <Check className="size-3.5 md:size-4" strokeWidth={3} />
                  </span>
                )}
                <span className="absolute inset-x-2.5 bottom-2 text-xs leading-tight font-semibold text-white md:inset-x-5 md:bottom-4 md:text-lg">{curto(it.nome)}</span>
              </button>
            </motion.li>
          )
        })}
      </ul>

      {/* ficha do programa escolhido */}
      <div className="md:col-start-1 md:row-start-2 md:self-center" aria-live="polite">
        <AnimatePresence mode="wait">
          <motion.div
            key={p.nome}
            className="glass rounded-2xl p-3 md:rounded-card md:p-7"
            initial={{ opacity: 0, y: 12, filter: 'blur(6px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            exit={{ opacity: 0, y: -8, filter: 'blur(6px)' }}
            transition={{ duration: 0.35, ease }}
          >
            <p className="text-xs font-semibold text-brand tabular-nums">
              {ativo + 1} de {ps.length}
            </p>
            <h3 className="mt-1 text-lg md:mt-2 md:text-3xl">{p.nome}</h3>
            <p className="mt-1 text-sm leading-relaxed text-white/75 md:mt-3 md:text-base">{p.descricao}</p>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  )
}
