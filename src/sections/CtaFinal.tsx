import { ArrowRight, FileText, Phone } from 'lucide-react'
import { EnrollButton } from '../components/EnrollContext'
import { Reveal } from '../components/Reveal'
import { Magnetic } from '../components/Magnetic'
import { SplitText } from '../components/SplitText'
import { content } from '../content'

export function CtaFinal() {
  return (
    <section className="bg-sand px-5 py-24 md:py-32">
      <Reveal className="mx-auto max-w-6xl">
        <div className="border-glow grain relative isolate overflow-hidden rounded-[36px] px-6 py-16 text-center text-white md:px-16 md:py-20">
          <img
            src="assets/campanha-2027/bg-desktop.webp"
            alt=""
            loading="lazy"
            className="absolute inset-0 -z-20 size-full object-cover opacity-45"
          />
          <div
            className="absolute inset-0 -z-10"
            style={{ background: 'radial-gradient(ellipse at center in oklch, oklch(0.21 0.07 272 / 0.55), oklch(0.21 0.07 272 / 0.92) 75%)' }}
          />
          <p className="eyebrow text-brand">Programa de Bolsas 2027</p>
          <SplitText
            className="mx-auto mt-4 max-w-3xl text-[clamp(2rem,5vw,3.6rem)] leading-[1.05] text-white"
            parts={[['O próximo capítulo do seu filho '], ['começa aqui.', 'text-brand']]}
          />
          <p className="mx-auto mt-5 max-w-xl text-white/80">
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
