import { MapPin, Phone, Rotate3d } from 'lucide-react'
import { SplitText } from '../components/SplitText'
import { Reveal } from '../components/Reveal'
import { SkewedCarousel } from '../components/SkewedCarousel'
import { content } from '../content'

const items = content.unidades.map((u) => ({ ...u, id: u.nome, image: u.imagem }))

export function Unidades() {
  return (
    <section id="unidades" className="overflow-hidden bg-cream py-24 md:py-28">
      <Reveal className="mx-auto flex max-w-6xl flex-wrap items-end justify-between gap-4 px-5">
        <div>
          <p className="eyebrow text-brand-ink">Nossas unidades</p>
          <SplitText className="section-title mt-3 max-w-xl" parts={[['Perto de você em '], ['Recife, Caruaru e Petrolina.', 'text-navy']]} />
        </div>
        <p className="max-w-sm">Arraste os cards e faça o tour virtual para conhecer os espaços antes da visita.</p>
      </Reveal>

      <Reveal delay={0.1} className="mx-auto mt-10 max-w-6xl">
        <SkewedCarousel
          label="Unidades"
          items={items}
          renderContent={(u) => (
            <>
              <p className="text-xs font-semibold tracking-[0.16em] text-white/80 uppercase">
                {u.cidade} · {u.uf}
              </p>
              <h3 className="mt-1 text-3xl text-white">{u.nome}</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/85">{u.descricao}</p>
              <p className="mt-3 flex gap-2 text-xs text-white/80">
                <MapPin className="mt-0.5 size-3.5 shrink-0" strokeWidth={2} /> {u.endereco}
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                <a
                  href={u.tour_virtual}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-ink transition hover:bg-brand-soft"
                >
                  <Rotate3d className="size-4" strokeWidth={2.25} /> Tour virtual
                </a>
                <a
                  href={u.link_telefone}
                  className="hairline-light inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm font-semibold text-white backdrop-blur transition hover:bg-white/20"
                >
                  <Phone className="size-4" strokeWidth={2.25} /> {u.telefone}
                </a>
              </div>
            </>
          )}
        />
      </Reveal>
    </section>
  )
}
