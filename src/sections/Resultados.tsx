import { Reveal } from '../components/Reveal'

// TODO(revisar): substituir os textos por números confirmados (ano, fonte e autorização).
// O pacote de assets traz as peças "feed-aprovados-ita-2022" e "ing-site-particulares-motivo".
const itens = [
  { icon: '/assets/icones/enem-incone-site-resultados-c9d6753.webp', titulo: 'ENEM', texto: 'Simulados no formato do Enem já a partir do 9º ano.' },
  { icon: '/assets/icones/ssa-3-incone-site-resultados-35c539e.webp', titulo: 'SSA', texto: 'Simulados no formato do SSA já a partir do 9º ano.' },
  { icon: '/assets/icones/medalha-incone-site-resultados-47e167b.webp', titulo: 'ITA e IME', texto: 'Turma Pré-ITA/IME dedicada na unidade Boa Viagem.' },
  { icon: '/assets/icones/particular-incone-site-resultados-eaee5d0.webp', titulo: 'Vestibulares', texto: 'Acompanhamento pedagógico e preparação para vestibulares na rotina do Ensino Médio.' },
]

export function Resultados() {
  return (
    <section
      className="relative overflow-hidden px-5 py-24 text-white md:py-28"
      style={{ background: 'linear-gradient(135deg in oklch, oklch(0.58 0.17 46), oklch(0.5 0.17 36))' }}
    >
      <div
        className="pointer-events-none absolute -right-40 -bottom-40 size-[34rem] rounded-full border-[56px] border-white/10"
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-6xl">
        <Reveal className="max-w-2xl">
          <p className="eyebrow text-white">Resultados</p>
          <h2 className="section-title mt-3 text-white">
            Preparação que <span className="text-ink">abre portas.</span>
          </h2>
        </Reveal>

        <ul className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {itens.map((it, i) => (
            <Reveal as="li" key={it.titulo} delay={i * 0.06} className="h-full rounded-[28px] border border-white/25 bg-white/12 p-2 backdrop-blur-sm">
                <div className="h-full rounded-[20px] bg-white p-5 text-text">
                  <div className="grid size-16 place-items-center rounded-full bg-brand-soft/60">
                    <img src={it.icon} alt="" className="size-11 object-contain" />
                  </div>
                  <h3 className="mt-5 text-xl">{it.titulo}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed">{it.texto}</p>
                </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}
