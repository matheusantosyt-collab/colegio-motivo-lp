import { AnimatePresence, motion } from 'motion/react'
import { useState } from 'react'

type Item = { title: string; text: string; image: string; tag?: string }

/**
 * Acordeão elástico de imagens: o painel ativo se estica e mostra título e texto,
 * os outros encolhem em faixas. Horizontal no desktop, vertical no celular.
 */
export function ElasticGallery({ items }: { items: Item[] }) {
  const [active, setActive] = useState(0)

  return (
    <ul className="flex h-[620px] flex-col gap-2 md:h-[520px] md:flex-row">
      {items.map((it, i) => {
        const open = i === active
        return (
          <li
            key={it.title}
            className="relative min-h-[64px] overflow-hidden rounded-[28px] transition-[flex-grow] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] md:min-w-[72px]"
            style={{ flexGrow: open ? 6 : 1, flexBasis: 0 }}
          >
            <button
              type="button"
              aria-expanded={open}
              onClick={() => setActive(i)}
              onPointerEnter={(e) => e.pointerType === 'mouse' && setActive(i)}
              onFocus={() => setActive(i)}
              className="group absolute inset-0 text-left"
            >
              <img
                src={it.image}
                alt=""
                loading="lazy"
                className={`absolute inset-0 size-full object-cover transition duration-[1.2s] ${open ? 'scale-100' : 'scale-125 grayscale-[35%]'}`}
              />
              <span
                className="absolute inset-0 transition-opacity duration-700"
                style={{
                  background: 'linear-gradient(180deg in oklch, oklch(0.21 0.07 272 / 0.1) 20%, oklch(0.21 0.07 272 / 0.9))',
                  opacity: open ? 1 : 0.75,
                }}
              />
              {!open && <span className="absolute inset-0 bg-ink/35 transition-colors group-hover:bg-ink/20" />}

              {/* número e título recolhidos */}
              <span className={`absolute top-4 left-4 font-mono text-xs font-semibold text-white/80 tabular-nums ${open ? '' : 'max-md:top-1/2 max-md:-translate-y-1/2'}`}>
                0{i + 1}
              </span>
              {!open && (
                <span className="absolute top-1/2 right-5 left-12 -translate-y-1/2 text-base font-semibold text-white md:top-auto md:right-auto md:bottom-6 md:left-1/2 md:-translate-x-1/2 md:translate-y-0 md:rotate-180 md:whitespace-nowrap md:[writing-mode:vertical-rl]">
                  {it.title}
                </span>
              )}

              <AnimatePresence>
                {open && (
                  <motion.span
                    key="content"
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0, transition: { delay: 0.25, duration: 0.5 } }}
                    exit={{ opacity: 0, transition: { duration: 0.15 } }}
                    className="absolute inset-x-0 bottom-0 block p-6 text-white md:p-8"
                  >
                    {it.tag && (
                      <span className="hairline-light mb-3 inline-block rounded-full bg-white/15 px-3 py-1 text-xs font-semibold backdrop-blur">
                        {it.tag}
                      </span>
                    )}
                    <span className="block text-2xl font-bold md:text-3xl">{it.title}</span>
                    <span className="mt-2 block max-w-md text-[0.95rem] leading-relaxed text-white/85">{it.text}</span>
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
          </li>
        )
      })}
    </ul>
  )
}
