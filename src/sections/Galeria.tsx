import { SplitText } from '../components/SplitText'
import { useState } from 'react'
import { motion, type PanInfo } from 'motion/react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { Reveal } from '../components/Reveal'

const fotos = [
  { src: 'assets/programas/escolinhas/ballet-e560033.webp', legenda: 'Balé nas Escolinhas' },
  { src: 'assets/programas/eventos/gremio-estudantil-aeafa85.webp', legenda: 'Grêmio estudantil' },
  { src: 'assets/programas/eventos/projeto-100-livros-8307b11.webp', legenda: 'Projeto 100 Livros' },
  { src: 'assets/programas/ensino-integral/img-9613-038b146.jpg', legenda: 'Ensino Integral' },
  { src: 'assets/programas/projetos-pedagogicos/matematica-essencial-motivo-qq03zfmar85i05z2r2kiiovv9uno1mm262rfqetx9i-1ba1c72.webp', legenda: 'Matemática Essencial' },
  { src: 'assets/segmentos/educacao-infantil/santecreative-139-7637ae8.webp', legenda: 'Anos Iniciais' },
]

/** Pilha de fotos: arraste para o lado ou use as setas. */
export function Galeria() {
  const [order, setOrder] = useState(fotos.map((_, i) => i))
  const next = () => setOrder((o) => [...o.slice(1), o[0]])
  const prev = () => setOrder((o) => [o[o.length - 1], ...o.slice(0, -1)])
  const onDragEnd = (_: unknown, info: PanInfo) => {
    if (Math.abs(info.offset.x) > 80 || Math.abs(info.velocity.x) > 400) next()
  }
  const atual = fotos[order[0]]

  return (
    <section className="overflow-hidden bg-white px-5 py-24 md:py-32">
      <div className="mx-auto grid max-w-6xl items-center gap-14 md:grid-cols-2">
        <Reveal>
          <p className="eyebrow text-brand-ink">Vida no Motivo</p>
          <SplitText className="section-title mt-3" parts={[['Um pouco do nosso '], ['dia a dia.', 'text-navy']]} />
          <p className="mt-4 max-w-md">
            Escolinhas, projetos, eventos e o dia a dia em sala. Um pouco do que acontece dentro das nossas unidades.
          </p>
          <div className="mt-8 flex items-center gap-3">
            <button type="button" onClick={prev} aria-label="Foto anterior" className="hairline grid size-11 place-items-center rounded-full bg-white text-navy transition hover:bg-brand hover:text-white">
              <ChevronLeft className="size-5" strokeWidth={2.25} />
            </button>
            <button type="button" onClick={next} aria-label="Próxima foto" className="hairline grid size-11 place-items-center rounded-full bg-white text-navy transition hover:bg-brand hover:text-white">
              <ChevronRight className="size-5" strokeWidth={2.25} />
            </button>
            <p className="ml-2 text-sm font-semibold text-ink" aria-live="polite">
              <span className="mr-2 font-mono text-brand-ink tabular-nums">0{order[0] + 1}/0{fotos.length}</span>
              {atual.legenda}
            </p>
          </div>
        </Reveal>

        <div className="relative mx-auto aspect-[4/5] w-full max-w-[380px]">
          {order
            .slice(0, 4)
            .reverse()
            .map((idx) => {
              const depth = order.indexOf(idx)
              const top = depth === 0
              return (
                <motion.figure
                  key={idx}
                  className={`absolute inset-0 overflow-hidden rounded-[28px] bg-sand p-2 shadow-2xl shadow-ink/15 ${top ? 'cursor-grab active:cursor-grabbing' : ''}`}
                  style={{ zIndex: 10 - depth }}
                  animate={{ scale: 1 - depth * 0.05, y: depth * 18, rotate: depth === 0 ? 0 : depth % 2 ? 5 : -5, x: depth === 0 ? 0 : depth % 2 ? 18 : -18, opacity: depth > 2 ? 0 : 1 }}
                  transition={{ type: 'spring', stiffness: 260, damping: 26 }}
                  drag={top ? 'x' : false}
                  dragSnapToOrigin
                  onDragEnd={top ? onDragEnd : undefined}
                  onTap={top ? next : undefined}
                >
                  <img src={fotos[idx].src} alt={fotos[idx].legenda} draggable={false} className="size-full rounded-[20px] object-cover" />
                </motion.figure>
              )
            })}
          <p className="absolute -bottom-10 inset-x-0 text-center text-xs font-medium text-text/80">Arraste ou toque para ver mais</p>
        </div>
      </div>
    </section>
  )
}
