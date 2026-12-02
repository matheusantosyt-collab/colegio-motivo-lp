import { SectionHeader } from '../components/SectionHeader'
import { FanGallery } from '../components/FanGallery'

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
    <section className="section overflow-hidden"
      style={{ background: 'radial-gradient(40% 32% at 50% 50% in oklab, oklch(0.4 0.15 272 / 0.45), transparent), radial-gradient(28% 22% at 100% 40% in oklab, oklch(0.69 0.17 50 / 0.12), transparent)' }}>
      <SectionHeader
        eyebrow="Vida no Motivo"
        parts={[['Um pouco do nosso '], ['dia a dia.', 'text-brand']]}
        lead="Escolinhas, projetos, eventos e o dia a dia em sala. Passe o mouse (ou toque) para abrir o leque."
      />
      <div className="mt-12 px-5 pb-10 md:mt-16">
        <FanGallery items={fotos} />
      </div>
    </section>
  )
}
