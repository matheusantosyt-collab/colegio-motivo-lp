import { SplitText } from '../components/SplitText'
import { Reveal } from '../components/Reveal'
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
    <section className="overflow-hidden bg-white px-5 pt-20 pb-28 md:pt-24 md:pb-36">
      <Reveal className="mx-auto max-w-2xl text-center">
        <p className="eyebrow justify-center text-brand-ink">Vida no Motivo</p>
        <SplitText className="section-title mt-3" parts={[['Um pouco do nosso '], ['dia a dia.', 'text-navy']]} />
        <p className="mx-auto mt-4 max-w-md">
          Escolinhas, projetos, eventos e o dia a dia em sala. Passe o mouse (ou toque) para abrir o leque.
        </p>
      </Reveal>
      <div className="mt-10 md:mt-14">
        <FanGallery items={fotos} />
      </div>
    </section>
  )
}
