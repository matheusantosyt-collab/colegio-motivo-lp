import { ArrowRight, FileText, Phone } from 'lucide-react'
import { EnrollButton } from '../components/EnrollContext'
import { Reveal } from '../components/Reveal'
import { Magnetic } from '../components/Magnetic'
import { SplitText } from '../components/SplitText'
import { OrbitGallery } from '../components/OrbitGallery'
import { content } from '../content'

// fotos das unidades e das etapas girando em volta da chamada
const orbita = [
  ...content.unidades.map((u) => u.imagem),
  ...content.etapas.map((e) => e.imagem),
  'assets/programas/escolinhas/futsal-610dd4e.webp',
]

export function CtaFinal() {
  return (
    <section className="bg-sand px-3 py-20 md:px-5 md:py-28">
      <Reveal className="mx-auto max-w-6xl">
        <div className="border-glow grain relative isolate flex min-h-[640px] flex-col items-center justify-center overflow-hidden rounded-[36px] px-6 py-20 text-center text-white md:min-h-[720px] md:px-16">
          <div
            className="absolute inset-0 -z-30"
            style={{ background: 'radial-gradient(ellipse at 50% 60% in oklch, oklch(0.3 0.1 272), var(--color-ink) 70%)' }}
          />

          {/* anel 3D de fotos */}
          <OrbitGallery
            images={orbita}
            className="absolute inset-x-0 top-[54%] -z-20 -translate-y-1/2 [--card-h:128px] [--card-w:96px] [--radius:200px] md:[--card-h:200px] md:[--card-w:150px] md:[--radius:330px]"
          />

          {/* vinheta central para leitura */}
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-10"
            style={{ background: 'radial-gradient(ellipse 46% 40% at 50% 48% in oklch, oklch(0.21 0.07 272 / 0.88), oklch(0.21 0.07 272 / 0.35) 70%, transparent)' }}
          />

          <p className="eyebrow text-brand">Programa de Bolsas 2027</p>
          <SplitText
            className="mx-auto mt-4 max-w-3xl text-[clamp(2.1rem,5vw,3.8rem)] leading-[1.04] text-white [text-shadow:0_6px_40px_oklch(0.21_0.07_272)]"
            parts={[['O próximo capítulo do seu filho '], ['começa aqui.', 'font-serif font-normal text-brand italic']]}
          />
          <p className="mx-auto mt-5 max-w-xl text-white/85 [text-shadow:0_2px_20px_oklch(0.21_0.07_272)]">
            Escolha a etapa, faça a pré-inscrição no Atlas e leia o edital com as regras do Programa de Bolsas.
          </p>
          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <Magnetic>
              <EnrollButton className="btn-brand shine group">
                Quero me inscrever <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" strokeWidth={2.5} />
              </EnrollButton>
            </Magnetic>
            <a href={content.edital} target="_blank" rel="noopener noreferrer" className="btn-ghost-light">
              <FileText className="size-4" strokeWidth={2.25} /> Ler o edital
            </a>
            <a href={content.contato.telefoneLink} className="btn-ghost-light">
              <Phone className="size-4" strokeWidth={2.25} /> {content.contato.telefone}
            </a>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
