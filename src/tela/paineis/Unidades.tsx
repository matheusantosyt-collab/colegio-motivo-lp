import { AnimatePresence, motion } from 'motion/react'
import { ArrowUpRight, Check, MapPin, Navigation, Phone } from 'lucide-react'
import { useState } from 'react'
import { content } from '../../content'
import { Titulo } from '../Titulo'

const ease = [0.22, 1, 0.36, 1] as const

export function Unidades() {
  const [ativo, setAtivo] = useState(0)
  const us = content.unidades
  const u = us[ativo]
  const mapa = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`Colégio Motivo ${u.endereco}`)}`

  return (
    <div className="mx-auto grid h-full w-full max-w-7xl grid-rows-[auto_minmax(0,1fr)_auto_auto] gap-3 px-4 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.4fr)] md:grid-rows-[auto_minmax(0,1fr)_auto] md:gap-x-12 md:gap-y-5 md:px-10">
      <Titulo eyebrow="Nossas unidades">
        4 unidades, <span className="text-brand">3 cidades.</span>
      </Titulo>

      {/* foto da unidade */}
      <div className="relative min-h-0 overflow-hidden rounded-card bg-ink-raised shadow-2xl md:col-start-2 md:row-span-3 md:row-start-1">
        <AnimatePresence initial={false}>
          <motion.img
            key={u.imagem}
            src={u.imagem}
            alt={`Unidade ${u.nome}`}
            className="absolute inset-0 size-full object-cover"
            initial={{ clipPath: 'inset(0% 0% 0% 100%)', scale: 1.1 }}
            animate={{ clipPath: 'inset(0% 0% 0% 0%)', scale: 1 }}
            exit={{ opacity: 0.6, transition: { duration: 0.8 } }}
            transition={{ duration: 0.9, ease }}
          />
        </AnimatePresence>
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/10 to-transparent" />
        <AnimatePresence mode="wait">
          <motion.div
            key={u.nome}
            className="absolute inset-x-0 bottom-0 p-4 md:p-7"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.45, delay: 0.2, ease }}
          >
            <p className="text-xs font-semibold tracking-[0.14em] text-brand uppercase">{u.cidade}</p>
            <h3 className="mt-1 text-2xl md:text-4xl">{u.nome}</h3>
            
          </motion.div>
        </AnimatePresence>
      </div>

      {/* escolha da unidade */}
      <ul className="grid grid-cols-4 gap-1.5 md:col-start-1 md:row-start-2 md:grid-cols-2 md:gap-2 md:self-end" aria-label="Unidades">
        {us.map((it, i) => {
          const on = i === ativo
          return (
            <li key={it.nome}>
              <button
                type="button"
                aria-pressed={on}
                onClick={() => setAtivo(i)}
                className={`relative w-full rounded-2xl border px-2.5 py-2 text-left transition-colors md:px-4 md:py-3 ${on ? 'glass border-brand' : 'border-white/10 hover:border-white/30'}`}
              >
                {on && (
                  <span aria-hidden="true" className="absolute top-2 right-2 hidden size-5 place-items-center rounded-full bg-brand text-white md:grid">
                    <Check className="size-3" strokeWidth={3} />
                  </span>
                )}
                <span className={`block truncate text-[0.8rem] font-bold md:text-base ${on ? 'text-white' : 'text-white/75'}`}>{it.nome}</span>
                <span className="block truncate text-[0.7rem] text-white/50 md:text-xs">{it.cidade} · {it.uf}</span>
              </button>
            </li>
          )
        })}
      </ul>

      {/* contato da unidade */}
      <AnimatePresence mode="wait">
        <motion.div
          key={u.nome}
          className="md:col-start-1 md:row-start-3"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.3, ease }}
        >
          <p className="mb-3 hidden text-[0.95rem] leading-relaxed md:tall:block">{u.descricao}</p>
          <p className="flex gap-2 text-sm leading-snug text-white/75">
            <MapPin className="mt-0.5 size-4 shrink-0 text-brand" strokeWidth={2.25} /> {u.endereco}
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            <a href={u.link_telefone} className="btn-glass px-4 py-2 text-sm">
              <Phone className="size-4 text-brand" strokeWidth={2.25} /> {u.telefone}
            </a>
            <a href={mapa} target="_blank" rel="noopener noreferrer" className="btn-glass px-4 py-2 text-sm">
              <Navigation className="size-4 text-brand" strokeWidth={2.25} /> Como chegar
            </a>
            {u.tour_virtual && (
              <a href={u.tour_virtual} target="_blank" rel="noopener noreferrer" className="btn-glass px-4 py-2 text-sm">
                Tour virtual <ArrowUpRight className="size-4" strokeWidth={2.25} />
              </a>
            )}
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  )
}
