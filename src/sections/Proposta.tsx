import { SectionHeader } from '../components/SectionHeader'
import { PhotoStory } from '../components/PhotoStory'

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
    <PhotoStory
      className="bg-proposta"
      items={pilares.map((p) => ({ title: p.title, image: p.image, text: p.text, kicker: p.tag }))}
      header={
        <SectionHeader
          index="01"
          eyebrow="Por que o Motivo"
          parts={[['Há 25 anos acompanhando cada etapa, '], ['do primeiro dia ao vestibular.', 'text-accent']]}
          lead="Role para passar pelos pilares da escola."
        />
      }
    />
  )
}
