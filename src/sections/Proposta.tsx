import { SplitText } from '../components/SplitText'
import { Reveal } from '../components/Reveal'
import { ElasticGallery } from '../components/ElasticGallery'

// TODO(revisar): textos de apoio redigidos para a LP; validar com a coordenação pedagógica.
const pilares = [
  {
    title: 'Acolhimento',
    tag: 'Educação Infantil',
    text: 'Desde a Educação Infantil, brincadeiras, descobertas e experiências em grupo ajudam a criança a construir autonomia.',
    image: 'assets/institucional/acolhimento-8ae90de.webp',
  },
  {
    title: 'Proposta pedagógica',
    tag: 'Etapa por etapa',
    text: 'Leitura, escrita e matemática ganham sentido em situações que convidam a investigar e resolver problemas, etapa por etapa.',
    image: 'assets/institucional/nossa-missao-proposta-pedagogica-5f53a39.webp',
  },
  {
    title: 'Protagonismo',
    tag: 'Eventos e projetos',
    text: 'Eventos como a Simulação ONU, a Noite da Poesia e o Motivo Cultural abrem espaço para o aluno se posicionar.',
    image: 'assets/institucional/protagonismo-bec7374.webp',
  },
  {
    title: 'Ética e convivência',
    tag: 'LIV',
    text: 'O Laboratório Inteligência de Vida trabalha emoções e relações no dia a dia, junto com valores construídos em família.',
    image: 'assets/institucional/etica-09987c1.webp',
  },
]

export function Proposta() {
  return (
    <section className="bg-cream px-5 pt-6 pb-24 md:pb-28">
      <div className="mx-auto max-w-6xl">
        <Reveal className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="eyebrow text-brand-ink">Por que o Motivo</p>
            <SplitText
              className="section-title mt-3"
              parts={[['Há 25 anos acompanhando cada etapa, '], ['do primeiro dia ao vestibular.', 'text-navy']]}
            />
          </div>
          <p className="max-w-xs text-sm">Passe o mouse ou toque nos painéis para conhecer os pilares da escola.</p>
        </Reveal>

        <Reveal delay={0.1} className="mt-12">
          <ElasticGallery items={pilares} />
        </Reveal>
      </div>
    </section>
  )
}
