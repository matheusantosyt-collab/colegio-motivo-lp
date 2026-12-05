import { AnimatePresence, motion } from 'motion/react'
import { ArrowUpRight, Check, MapPin } from 'lucide-react'
import { useState } from 'react'
import { content } from '../../content'
import { Titulo } from '../Titulo'

const ease = [0.22, 1, 0.36, 1] as const
const nomeCurto = (n: string) => n.replace('Ensino Fundamental – ', 'Fundamental · ')

/** Cartões que se expandem: a etapa escolhida abre e mostra descrição e inscrição. */
export function Etapas() {
  const [ativo, setAtivo] = useState(0)
  const etapas = content.etapas

  return (
    <div className="mx-auto flex h-full w-full max-w-7xl flex-col gap-3 px-4 md:gap-6 md:px-10">
      <Titulo
        eyebrow="Etapas de ensino"
        aside={<p className="hidden max-w-xs text-sm text-white/60 md:block">Escolha uma etapa para ver os detalhes e seguir direto para a pré-inscrição 2027.</p>}
      >
        Uma escola para cada <span className="text-brand">fase do seu filho.</span>
      </Titulo>

      <ul className="flex min-h-0 flex-1 flex-col gap-1.5 md:flex-row md:gap-3" aria-label="Etapas de ensino">
        {etapas.map((e, i) => {
          const on = i === ativo
          return (
            <motion.li
              key={e.nome}
              className="relative min-h-0 min-w-0 overflow-hidden rounded-[22px] md:rounded-card"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0, flexGrow: on ? 5 : 1 }}
              transition={{ flexGrow: { type: 'spring', stiffness: 170, damping: 26 }, default: { duration: 0.6, delay: 0.1 + i * 0.06, ease } }}
              style={{ flexBasis: 0 }}
              onPointerEnter={(ev) => ev.pointerType === 'mouse' && setAtivo(i)}
            >
              <button
                type="button"
                aria-pressed={on}
                aria-label={e.nome}
                onClick={() => setAtivo(i)}
                className={`absolute inset-0 size-full text-left outline-none focus-visible:ring-4 focus-visible:ring-brand ${on ? 'ring-[3px] ring-brand ring-inset' : ''}`}
              >
                <img src={e.imagem} alt="" draggable={false} className={`absolute inset-0 -z-10 size-full object-cover transition duration-700 ${on ? 'scale-100' : 'scale-110 grayscale-[35%]'}`} />
                <span aria-hidden="true" className={`absolute inset-0 -z-10 transition-opacity duration-500 ${on ? 'bg-gradient-to-t from-ink via-ink/50 to-ink/0' : 'bg-ink/55'}`} />
                <span className="absolute top-3 left-4 text-xs font-semibold text-white/80 tabular-nums md:top-4 md:left-5">0{i + 1}</span>
                {on && (
                  <span aria-hidden="true" className="absolute top-2.5 right-3 grid size-7 place-items-center rounded-full bg-brand text-white shadow-md md:top-3.5 md:right-4">
                    <Check className="size-4" strokeWidth={3} />
                  </span>
                )}
                {/* rótulo do cartão fechado */}
                {!on && (
                  <span className="absolute inset-x-4 bottom-2.5 truncate text-sm font-semibold text-white md:inset-x-auto md:bottom-5 md:left-1/2 md:origin-center md:-translate-x-1/2 md:-rotate-90 md:text-base md:whitespace-nowrap md:[transform-origin:center] md:[translate:0_-4rem]">
                    {e.curto}
                  </span>
                )}
              </button>

              {/* conteúdo da etapa aberta */}
              <AnimatePresence>
                {on && (
                  <motion.div
                    key={e.nome}
                    className="pointer-events-none absolute inset-x-0 bottom-0 p-4 md:p-7"
                    initial={{ opacity: 0, y: 16, filter: 'blur(6px)' }}
                    animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                    exit={{ opacity: 0, transition: { duration: 0.15 } }}
                    transition={{ duration: 0.5, delay: 0.15, ease }}
                  >
                    {e.unidade && (
                      <p className="mb-1.5 inline-flex items-center gap-1 text-xs font-semibold tracking-[0.14em] text-brand uppercase">
                        <MapPin className="size-3.5" strokeWidth={2.5} /> Só em {e.unidade}
                      </p>
                    )}
                    <h3 className="text-xl md:text-3xl">{nomeCurto(e.nome)}</h3>
                    <p className="mt-1 line-clamp-2 max-w-lg text-sm leading-relaxed text-white/80 md:mt-2 md:line-clamp-none md:text-[0.95rem]">{e.descricao}</p>
                    <a
                      href={e.atlasUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-brand group pointer-events-auto mt-3 px-4 py-2 text-sm md:mt-5 md:px-6 md:py-3"
                    >
                      Inscrever nesta etapa
                      <ArrowUpRight className="size-4 transition-transform group-hover:rotate-45" strokeWidth={2.5} />
                    </a>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.li>
          )
        })}
      </ul>
    </div>
  )
}
