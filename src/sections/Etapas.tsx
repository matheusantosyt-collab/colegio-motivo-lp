import { TiltCard } from '../components/TiltCard'
import { SplitText } from '../components/SplitText'
import { ArrowUpRight, MapPin } from 'lucide-react'
import { Carousel } from '../components/Carousel'
import { Reveal } from '../components/Reveal'
import { content } from '../content'

export function Etapas() {
  return (
    <section
      id="etapas"
      className="relative overflow-hidden py-24 md:py-28"
      style={{ background: 'linear-gradient(160deg in oklch, oklch(0.8 0.1 232), oklch(0.66 0.13 255))' }}
    >
      {/* curva de transição vinda da seção creme */}
      <div className="absolute inset-x-0 -top-px h-16 bg-cream [clip-path:ellipse(60%_100%_at_50%_0%)]" aria-hidden="true" />

      <Reveal className="relative mx-auto max-w-6xl px-5">
        <p className="eyebrow text-ink/70">Etapas de ensino</p>
        <div className="mt-3 flex flex-wrap items-end justify-between gap-4">
          <SplitText className="section-title max-w-xl" parts={[['Uma escola para cada '], ['fase do seu filho.', 'text-navy']]} />
          <p className="max-w-sm text-ink/75">Escolha a etapa e siga direto para a pré-inscrição 2027.</p>
        </div>
      </Reveal>

      <Reveal delay={0.1}>
        <Carousel label="Etapas de ensino" className="mt-12">
          {content.etapas.map((e, i) => (
            <li key={e.nome} className="w-[82vw] max-w-[340px] shrink-0 snap-start">
              <TiltCard className="rounded-[28px]">
              <article className="flex h-full flex-col rounded-[28px] bg-white p-2 shadow-xl shadow-ink/10">
                {/* raio interno = 28 - 8 = 20 */}
                <div className="relative aspect-[4/3] overflow-hidden rounded-[20px] bg-sand">
                  <img src={e.imagem} alt="" loading="lazy" className="size-full object-cover transition duration-700 hover:scale-105" />
                  <span className="absolute right-3 bottom-3 rounded-full bg-white/90 px-2.5 py-1 font-mono text-xs font-semibold text-ink tabular-nums backdrop-blur">
                    0{i + 1}<span className="text-text/60">/0{content.etapas.length}</span>
                  </span>
                  {e.unidade && (
                    <span className="absolute top-3 left-3 inline-flex items-center gap-1 rounded-full bg-ink/80 px-3 py-1 text-xs font-semibold text-white backdrop-blur">
                      <MapPin className="size-3.5" strokeWidth={2.5} /> Só em {e.unidade}
                    </span>
                  )}
                </div>
                <div className="flex flex-1 flex-col px-4 pt-5 pb-4">
                  <h3 className="text-xl">{e.nome.replace('Ensino Fundamental – ', 'Fundamental · ')}</h3>
                  <p className="mt-2 flex-1 text-[0.95rem] leading-relaxed">{e.descricao}</p>
                  <a
                    href={e.atlasUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group mt-5 inline-flex items-center justify-between rounded-full bg-sand py-2 pr-2 pl-5 text-sm font-semibold text-navy transition hover:bg-brand hover:text-white"
                  >
                    Inscrever nesta etapa
                    <span className="grid size-8 place-items-center rounded-full bg-white text-navy transition group-hover:rotate-45">
                      <ArrowUpRight className="size-4" strokeWidth={2.5} />
                    </span>
                  </a>
                </div>
              </article>
              </TiltCard>
            </li>
          ))}
        </Carousel>
      </Reveal>
    </section>
  )
}
