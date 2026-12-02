import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Plus } from 'lucide-react'
import { Carousel } from '../components/Carousel'
import { Reveal } from '../components/Reveal'
import { content } from '../content'

function ProgramaCard({ nome, descricao, imagem }: (typeof content.programas)[number]) {
  const [open, setOpen] = useState(false)
  return (
    <li className="w-[78vw] max-w-[300px] shrink-0 snap-start">
      <article className="hairline-light relative aspect-[3/4] overflow-hidden rounded-[28px] bg-ink-raised">
        <img src={imagem} alt="" loading="lazy" className="absolute inset-0 size-full object-cover" />
        <div
          className="absolute inset-0"
          style={{ background: 'linear-gradient(180deg in oklch, transparent 35%, oklch(0.21 0.07 272 / 0.92) 82%)' }}
        />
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
          <AnimatePresence initial={false}>
            {open && (
              <motion.p
                id={`prog-${nome}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                className="mb-4 text-[0.95rem] leading-relaxed text-white/90"
              >
                {descricao}
              </motion.p>
            )}
          </AnimatePresence>
          <div className="flex items-end justify-between gap-3">
            <h3 className="text-lg leading-tight text-white">{nome}</h3>
            <button
              type="button"
              aria-expanded={open}
              aria-label={open ? `Fechar detalhes de ${nome}` : `Ver detalhes de ${nome}`}
              onClick={() => setOpen((v) => !v)}
              className={`grid size-10 shrink-0 place-items-center rounded-full border border-white/40 text-white transition duration-300 ${open ? 'rotate-45 bg-brand border-brand' : 'hover:bg-white/15'}`}
            >
              <Plus className="size-5" strokeWidth={2.25} />
            </button>
          </div>
        </div>
      </article>
    </li>
  )
}

export function Programas() {
  return (
    <section id="programas" className="bg-ink py-24 text-white md:py-28">
      <Reveal className="mx-auto max-w-6xl px-5">
        <p className="eyebrow text-brand">Programas Motivo</p>
        <div className="mt-3 flex flex-wrap items-end justify-between gap-4">
          <h2 className="section-title max-w-xl text-white">Muito além da sala de aula.</h2>
          <p className="max-w-sm text-white/70">Inglês, esporte, cultura e educação socioemocional no dia a dia.</p>
        </div>
      </Reveal>
      <Reveal delay={0.1}>
        <Carousel label="Programas" tone="dark" className="mt-12">
          {content.programas.map((p) => (
            <ProgramaCard key={p.nome} {...p} />
          ))}
        </Carousel>
      </Reveal>
    </section>
  )
}
