import { PhotoStory } from '../components/PhotoStory'
import { SectionHeader } from '../components/SectionHeader'
import { content } from '../content'

const items = content.programas.map((p) => ({ title: p.nome, image: p.imagem, text: p.descricao }))

export function Programas() {
  return (
    <PhotoStory
      id="programas"
      // sempre escura, nas duas versões do site
      className="theme-dark bg-ink"
      items={items}
      header={
        <SectionHeader
          index="03"
          eyebrow="Programas"
          parts={[['Muito além da '], ['sala de aula.', 'text-accent']]}
          lead="Bilíngue, integral, escolinhas, LIV, eventos e projetos — role para conhecer cada um."
        />
      }
    />
  )
}
