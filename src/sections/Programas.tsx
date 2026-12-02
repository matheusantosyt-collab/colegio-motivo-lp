import { WorksWheel } from '../components/WorksWheel'
import { content } from '../content'

const items = content.programas.map((p) => ({ ...p, title: p.nome, image: p.imagem }))

export function Programas() {
  return (
    <WorksWheel
      id="programas"
      items={items}
      title={
        <div>
          <p className="eyebrow justify-center text-brand">Programas</p>
          <h2 className="section-title mt-3 text-white">
            Muito além da <span className="font-serif font-normal text-brand italic">sala de aula.</span>
          </h2>
        </div>
      }
      renderDetail={(p) => (
        <div>
          <h3 className="text-2xl text-white">{p.nome}</h3>
          <p className="mx-auto mt-2 max-w-md text-[0.95rem] leading-relaxed text-white/75">{p.descricao}</p>
        </div>
      )}
    />
  )
}
