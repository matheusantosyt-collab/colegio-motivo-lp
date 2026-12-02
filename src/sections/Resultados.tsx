import { motion } from 'motion/react'
import { Counter } from '../components/Counter'
import { OrbitBadge } from '../components/OrbitBadge'
import { Reveal } from '../components/Reveal'
import { SplitText } from '../components/SplitText'

// TODO(revisar): substituir os textos por números confirmados (ano, fonte e autorização).
// O pacote de assets traz as peças "feed-aprovados-ita-2022" e "ing-site-particulares-motivo".
const itens = [
  { icon: 'assets/icones/enem-incone-site-resultados-c9d6753.webp', titulo: 'ENEM', texto: 'Simulados no formato do Enem já a partir do 9º ano.' },
  { icon: 'assets/icones/ssa-3-incone-site-resultados-35c539e.webp', titulo: 'SSA', texto: 'Simulados no formato do SSA já a partir do 9º ano.' },
  { icon: 'assets/icones/medalha-incone-site-resultados-47e167b.webp', titulo: 'ITA e IME', texto: 'Turma Pré-ITA/IME dedicada na unidade Boa Viagem.' },
  { icon: 'assets/icones/particular-incone-site-resultados-eaee5d0.webp', titulo: 'Vestibulares', texto: 'Acompanhamento pedagógico e preparação para vestibulares na rotina do Ensino Médio.' },
]

export function Resultados() {
  return (
    <section
      className="relative overflow-hidden py-24 text-white md:py-28"
      style={{ background: 'radial-gradient(80% 60% at 85% 30% in oklch, oklch(0.66 0.17 55 / 0.55), transparent), linear-gradient(180deg in oklch, var(--color-orange-top), var(--color-orange-bottom))' }}
    >
      <div
        className="pointer-events-none absolute -right-40 -bottom-40 size-[34rem] rounded-full border-[56px] border-white/10"
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-6xl px-5 md:px-8">
        <div className="flex flex-wrap items-center justify-between gap-8">
          <Reveal className="max-w-2xl">
            <p className="eyebrow text-white">Resultados</p>
            <SplitText className="section-title mt-3 text-white" parts={[['Preparação que '], ['abre portas.', 'text-ink']]} />
          </Reveal>
          <OrbitBadge text="Excelência que dá resultado • 25 anos • " className="w-36 text-white md:w-44">
            <span className="grid place-items-center leading-none">
              <Counter to={25} className="text-4xl font-bold md:text-5xl" />
              <span className="mt-1 text-[0.65rem] font-semibold tracking-[0.2em] uppercase">anos</span>
            </span>
          </OrbitBadge>
        </div>

        <ul className="mt-12 grid md:mt-16 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {itens.map((it, i) => (
            <motion.li
              key={it.titulo}
              initial={{ opacity: 0, y: 50, rotate: i % 2 ? 4 : -4, scale: 0.9 }}
              whileInView={{ opacity: 1, y: 0, rotate: 0, scale: 1 }}
              whileHover={{ y: -8, rotate: i % 2 ? 1.5 : -1.5 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ type: 'spring', stiffness: 160, damping: 18, delay: i * 0.08 }}
              className="group h-full rounded-[28px] border border-white/25 bg-white/12 p-2 backdrop-blur-sm"
            >
                <div className="h-full rounded-[20px] bg-white p-5 text-text">
                  <div className="grid size-16 place-items-center rounded-full bg-brand-soft/60">
                    <img src={it.icon} alt="" className="size-11 object-contain transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-6" />
                  </div>
                  <h3 className="mt-5 text-xl">{it.titulo}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed">{it.texto}</p>
                </div>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  )
}
