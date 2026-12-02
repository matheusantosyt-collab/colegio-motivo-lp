import { SectionHeader } from '../components/SectionHeader'
import { ArrowUpRight, MapPin } from 'lucide-react'
import { Reveal } from '../components/Reveal'
import { PerspectiveGallery } from '../components/PerspectiveGallery'
import { content } from '../content'

// matiz do degradê de cada etapa (oklch)
const hues = [50, 235, 272, 20, 300]

const items = content.etapas.map((e, i) => ({
  ...e,
  id: e.nome,
  title: e.curto,
  image: e.imagem,
  hue: hues[i % hues.length],
}))

export function Etapas() {
  return (
    <section
      id="etapas"
      className="relative overflow-hidden py-24 md:py-28"
      style={{ background: 'linear-gradient(180deg in oklch, var(--color-sky-top), var(--color-sky-bottom))' }}
    >
      <SectionHeader
        align="center"
        eyebrow="Etapas de ensino"
        parts={[['Uma escola para cada '], ['fase do seu filho.', 'text-navy']]}
        lead="Passe o mouse pelos cards (ou toque) para escolher a etapa e seguir direto para a pré-inscrição 2027."
      />

      <Reveal delay={0.1} className="mt-12 md:mt-16">
        <PerspectiveGallery
          label="Etapas de ensino"
          items={items}
          renderDetail={(e, i) => (
            <div className="hairline rounded-[28px] bg-white/85 p-6 text-center shadow-xl shadow-ink/10 backdrop-blur md:p-7">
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
              <a
                href={e.atlasUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-brand shine group mt-5"
              >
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
