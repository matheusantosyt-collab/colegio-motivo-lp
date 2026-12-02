import { SectionHeader } from '../components/SectionHeader'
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
    <section
      className="pt-6 pb-10 md:pb-12"
      style={{
        background:
          'radial-gradient(45% 60% at 100% 10% in oklab, oklch(0.69 0.17 50 / 0.09), transparent), linear-gradient(180deg in oklab, var(--color-cream), var(--color-sand))',
      }}
    >
      <SectionHeader
        eyebrow="Por que o Motivo"
        parts={[['Há 25 anos acompanhando cada etapa, '], ['do primeiro dia ao vestibular.', 'text-navy']]}
        lead="Passe o mouse ou toque nos painéis para conhecer os pilares da escola."
      />
      <Reveal delay={0.1} className="mx-auto mt-12 max-w-6xl px-5 md:mt-16 md:px-8">
        <ElasticGallery items={pilares} />
      </Reveal>
    </section>
  )
}
