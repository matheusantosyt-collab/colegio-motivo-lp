import { SectionHeader } from '../components/SectionHeader'
import { ArrowUpRight, MapPin } from 'lucide-react'
import { Reveal } from '../components/Reveal'
import { PerspectiveGallery } from '../components/PerspectiveGallery'
import { content } from '../content'

const items = content.etapas.map((e) => ({
  ...e,
  id: e.nome,
  title: e.curto,
  image: e.imagem,
}))

export function Etapas() {
  return (
    <section
      id="etapas"
      className="section relative overflow-hidden"
      // continua o degradê da Proposta (névoa) e escurece rumo ao marinho de Programas
      style={{
        background:
          'radial-gradient(50% 45% at 0% 20% in oklab, oklch(0.69 0.17 50 / 0.08), transparent), radial-gradient(60% 50% at 100% 60% in oklab, oklch(0.45 0.15 272 / 0.16), transparent), linear-gradient(180deg in oklab, var(--color-sand), var(--color-mist-deep))',
      }}
    >
      <SectionHeader
        eyebrow="Etapas de ensino"
        parts={[['Uma escola para cada '], ['fase do seu filho.', 'text-navy']]}
        lead="Passe o mouse pelos cards (ou toque) para escolher a etapa e seguir direto para a pré-inscrição 2027."
      />

      <Reveal delay={0.1} className="mt-12 md:mt-16">
        <PerspectiveGallery
          label="Etapas de ensino"
          items={items}
          renderDetail={(e, i) => (
            <div className="card text-center">
              <p className="text-xs font-semibold tracking-[0.16em] text-brand-ink uppercase">
                {e.unidade ? (
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="size-3.5" strokeWidth={2.5} /> Só em {e.unidade}
                  </span>
                ) : (
                  `Etapa 0${i + 1}`
                )}
              </p>
              <h3 className="mt-2 text-2xl">{e.nome.replace('Ensino Fundamental – ', 'Fundamental · ')}</h3>
              <p className="mx-auto mt-2 max-w-lg leading-relaxed">{e.descricao}</p>
              <a href={e.atlasUrl} target="_blank" rel="noopener noreferrer" className="btn-brand shine group mt-5">
                Inscrever nesta etapa
                <ArrowUpRight className="size-4 transition-transform group-hover:rotate-45" strokeWidth={2.5} />
              </a>
            </div>
          )}
        />
      </Reveal>
    </section>
  )
}
