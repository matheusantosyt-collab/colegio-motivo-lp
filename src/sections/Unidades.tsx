import { SplitText } from '../components/SplitText'
import { MapPin, Phone, Rotate3d } from 'lucide-react'
import { Reveal } from '../components/Reveal'
import { content } from '../content'

export function Unidades() {
  return (
    <section id="unidades" className="bg-cream px-5 py-24 md:py-32">
      <div className="mx-auto max-w-6xl">
        <Reveal className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow text-brand-ink">Nossas unidades</p>
            <SplitText className="section-title mt-3 max-w-xl" parts={[['Perto de você em '], ['Recife, Caruaru e Petrolina.', 'text-navy']]} />
          </div>
          <p className="max-w-sm">Faça o tour virtual e conheça os espaços antes da visita.</p>
        </Reveal>

        <ul className="mt-12 grid gap-4 md:grid-cols-2">
          {content.unidades.map((u, i) => (
            <Reveal as="li" key={u.nome} delay={(i % 2) * 0.08} className="hairline group grid h-full gap-2 rounded-[28px] bg-white p-2 sm:grid-cols-[0.9fr_1fr]">
                <div className="relative aspect-[16/10] overflow-hidden rounded-[20px] bg-sand sm:aspect-auto">
                  <img
                    src={u.imagem}
                    alt={`Fachada da unidade ${u.nome}`}
                    loading="lazy"
                    className="absolute inset-0 size-full object-cover transition duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-col p-4">
                  <p className="text-xs font-semibold tracking-[0.14em] text-brand-ink uppercase">{u.cidade} · {u.uf}</p>
                  <h3 className="mt-1 text-2xl">{u.nome}</h3>
                  <p className="mt-2 text-sm leading-relaxed">{u.descricao}</p>
                  <div className="mt-4 grid gap-2 text-sm">
                    <p className="flex gap-2">
                      <MapPin className="mt-0.5 size-4 shrink-0 text-navy" strokeWidth={2} /> {u.endereco}
                    </p>
                    <a href={u.link_telefone} className="flex gap-2 font-semibold text-navy hover:text-brand-ink">
                      <Phone className="mt-0.5 size-4 shrink-0" strokeWidth={2.25} /> {u.telefone}
                    </a>
                  </div>
                  <a
                    href={u.tour_virtual}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 inline-flex items-center justify-center gap-2 self-start rounded-full bg-navy px-5 py-2.5 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-ink"
                  >
                    <Rotate3d className="size-4" strokeWidth={2.25} /> Tour virtual
                  </a>
                </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}
