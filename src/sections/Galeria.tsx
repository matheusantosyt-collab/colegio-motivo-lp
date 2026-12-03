import { SectionHeader } from '../components/SectionHeader'
import { WarpCarousel } from '../components/WarpCarousel'

const fotos = [
  { src: 'assets/programas/escolinhas/ballet-e560033.webp', legenda: 'Balé nas Escolinhas' },
  { src: 'assets/programas/eventos/gremio-estudantil-aeafa85.webp', legenda: 'Grêmio estudantil' },
  { src: 'assets/programas/eventos/projeto-100-livros-8307b11.webp', legenda: 'Projeto 100 Livros' },
  { src: 'assets/segmentos/educacao-infantil/santecreative-139-7637ae8.webp', legenda: 'Educação Infantil' },
  { src: 'assets/programas/ensino-integral/img-9613-038b146.jpg', legenda: 'Ensino Integral' },
  { src: 'assets/programas/projetos-pedagogicos/matematica-essencial-motivo-qq03zfmar85i05z2r2kiiovv9uno1mm262rfqetx9i-1ba1c72.webp', legenda: 'Matemática Essencial' },
]

export function Galeria() {
  return (
    <section className="section overflow-hidden bg-galeria">
      <SectionHeader
        index="06"
        eyebrow="Vida no Motivo"
        parts={[['Um pouco do nosso '], ['dia a dia.', 'text-accent']]}
        lead="Escolinhas, projetos, eventos e o dia a dia em sala. Arraste, clique nas laterais ou use as setas."
      />
      <div className="mt-8 md:mt-12">
        <WarpCarousel label="Vida no Motivo" items={fotos} />
      </div>
    </section>
  )
}
