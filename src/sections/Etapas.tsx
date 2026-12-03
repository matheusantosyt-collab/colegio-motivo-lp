import { SectionHeader } from '../components/SectionHeader'
import { ArrowUpRight, MapPin } from 'lucide-react'
import { Reveal } from '../components/Reveal'
import { PerspectiveGallery } from '../components/PerspectiveGallery'
import { GlowCard } from '../components/GlowCard'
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
      className="section relative overflow-hidden bg-etapas"
    >
      <SectionHeader
        index="02"
        eyebrow="Etapas de ensino"
        parts={[['Uma escola para cada '], ['fase do seu filho.', 'text-accent']]}
        lead="Passe o mouse pelos cards (ou toque) para escolher a etapa e seguir direto para a pré-inscrição 2027."
      />

      <Reveal delay={0.1} className="mt-8 md:mt-12">
        <PerspectiveGallery
          label="Etapas de ensino"
          items={items}
          renderDetail={(e, i) => (
            // faixa horizontal na largura da coluna: etapa | descrição | ação
            <GlowCard tilt={false} innerClassName="grid items-center gap-4 p-6 text-center text-fg md:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)_auto] md:gap-10 md:p-7 md:text-left">
              <div>
                <p className="text-xs font-semibold tracking-[0.16em] text-eyebrow uppercase">
                  {e.unidade ? (
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="size-3.5" strokeWidth={2.5} /> Só em {e.unidade}
                    </span>
                  ) : (
                    `Etapa 0${i + 1}`
                  )}
                </p>
                <h3 className="mt-2 text-2xl text-heading">{e.nome.replace('Ensino Fundamental – ', 'Fundamental · ')}</h3>
              </div>
              <p className="leading-relaxed">{e.descricao}</p>
              <a href={e.atlasUrl} target="_blank" rel="noopener noreferrer" className="btn-brand shine group justify-self-center md:justify-self-end">
                Inscrever nesta etapa
                <ArrowUpRight className="size-4 transition-transform group-hover:rotate-45" strokeWidth={2.5} />
              </a>
            </GlowCard>
          )}
        />
      </Reveal>
    </section>
  )
}
