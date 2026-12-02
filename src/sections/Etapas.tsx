import { ArrowUpRight, MapPin } from 'lucide-react'
import { SplitText } from '../components/SplitText'
import { Reveal } from '../components/Reveal'
import { WarpCarousel } from '../components/WarpCarousel'
import { content } from '../content'

type Etapa = (typeof content.etapas)[number]

function EtapaCard({ e, active, i }: { e: Etapa; active: boolean; i: number }) {
  return (
    <article
      className={`flex h-full flex-col rounded-[28px] bg-white p-2 transition-shadow duration-500 ${
        active ? 'shadow-2xl shadow-ink/25' : 'shadow-lg shadow-ink/10'
      }`}
    >
      {/* raio interno = 28 - 8 = 20 */}
      <div className="relative aspect-[4/3] overflow-hidden rounded-[20px] bg-sand">
        <img
          src={e.imagem}
          alt=""
          loading="lazy"
          draggable={false}
          className={`size-full object-cover transition duration-[1.2s] ${active ? 'scale-100' : 'scale-110'}`}
        />
        <span className="absolute right-3 bottom-3 rounded-full bg-white/90 px-2.5 py-1 font-mono text-xs font-semibold text-ink tabular-nums backdrop-blur">
          0{i + 1}
          <span className="text-text/60">/0{content.etapas.length}</span>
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
          tabIndex={active ? 0 : -1}
          className="group mt-5 inline-flex items-center justify-between rounded-full bg-sand py-2 pr-2 pl-5 text-sm font-semibold text-navy transition hover:bg-brand-strong hover:text-white"
        >
          Inscrever nesta etapa
          <span className="grid size-8 place-items-center rounded-full bg-white text-navy transition group-hover:rotate-45">
            <ArrowUpRight className="size-4" strokeWidth={2.5} />
          </span>
        </a>
      </div>
    </article>
  )
}

export function Etapas() {
  return (
    <section
      id="etapas"
      className="relative overflow-hidden py-20 md:py-24"
      style={{ background: 'linear-gradient(180deg in oklch, var(--color-sky-top), var(--color-sky-bottom))' }}
    >
      <Reveal className="relative mx-auto max-w-6xl px-5 text-center">
        <p className="eyebrow justify-center text-ink/70">Etapas de ensino</p>
        <SplitText
          className="section-title mx-auto mt-3 max-w-2xl"
          parts={[['Uma escola para cada '], ['fase do seu filho.', 'text-navy']]}
        />
        <p className="mx-auto mt-4 max-w-md text-ink/75">
          Arraste, use as setas ou toque num card para escolher a etapa e seguir direto para a pré-inscrição 2027.
        </p>
      </Reveal>

      <Reveal delay={0.1} className="mt-14">
        <WarpCarousel
          label="Etapas de ensino"
          start={Math.floor(content.etapas.length / 2)}
          items={content.etapas}
          renderItem={(e, active, i) => <EtapaCard e={e} active={active} i={i} />}
        />
      </Reveal>
    </section>
  )
}
