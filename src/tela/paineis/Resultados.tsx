import { motion } from 'motion/react'
import { ArrowRight, MapPin } from 'lucide-react'
import { Counter } from '../../components/Counter'
import { EnrollButton } from '../../components/EnrollContext'
import { Titulo } from '../Titulo'

// TODO(revisar): substituir os textos por números confirmados (ano, fonte e autorização).
const itens = [
  { icon: 'assets/icones/enem-incone-site-resultados-c9d6753.webp', titulo: 'ENEM', texto: 'Simulados no formato do Enem já a partir do 9º ano.' },
  { icon: 'assets/icones/ssa-3-incone-site-resultados-35c539e.webp', titulo: 'SSA', texto: 'Simulados no formato do SSA já a partir do 9º ano.' },
  { icon: 'assets/icones/particular-incone-site-resultados-eaee5d0.webp', titulo: 'Vestibulares', texto: 'Acompanhamento pedagógico e preparação para vestibulares na rotina do Ensino Médio.' },
]

const ease = [0.22, 1, 0.36, 1] as const
const flip = (i: number) => ({
  initial: { opacity: 0, y: 50, rotateX: -25, filter: 'blur(8px)' },
  animate: { opacity: 1, y: 0, rotateX: 0, filter: 'blur(0px)' },
  transition: { duration: 0.75, delay: 0.1 + i * 0.1, ease },
  style: { transformPerspective: 1100, transformOrigin: '50% 100%' },
})

export function Resultados() {
  return (
    <div className="mx-auto grid h-full w-full max-w-7xl grid-rows-[auto_minmax(0,1fr)_auto] gap-3 px-4 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.6fr)] md:grid-rows-[auto_minmax(0,1fr)] md:gap-x-12 md:gap-y-6 md:px-10">
      <Titulo eyebrow="Resultados">
        Preparação que <span className="text-brand">abre portas.</span>
      </Titulo>

      {/* bento */}
      <div className="grid min-h-0 grid-cols-3 grid-rows-[minmax(0,1fr)_auto] gap-1.5 md:col-start-2 md:row-span-2 md:row-start-1 md:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] md:grid-rows-3 md:gap-3">
        <motion.div {...flip(0)} className="glow-border group relative col-span-3 min-h-0 overflow-hidden rounded-card md:col-span-1 md:row-span-3">
          <img src="assets/segmentos/turma-pre-ita-ime/pre-ita-card.webp" alt="Estudantes da turma Pré-ITA/IME" className="absolute inset-0 size-full rounded-[27px] object-cover transition-transform duration-[1.2s] group-hover:scale-105" />
          <div aria-hidden="true" className="absolute inset-0 rounded-[27px] bg-gradient-to-t from-ink via-ink/40 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 p-4 md:p-7">
            <p className="inline-flex items-center gap-1 text-xs font-semibold tracking-[0.14em] text-brand uppercase">
              <MapPin className="size-3.5" strokeWidth={2.5} /> Unidade Boa Viagem
            </p>
            <div className="mt-2 flex items-center gap-3">
              <span className="grid size-10 shrink-0 place-items-center rounded-full bg-white md:size-12">
                <img src="assets/icones/medalha-incone-site-resultados-47e167b.webp" alt="" className="size-7 object-contain md:size-8" />
              </span>
              <h3 className="text-2xl md:text-4xl">ITA e IME</h3>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-white/80 md:text-base">Turma Pré-ITA/IME dedicada na unidade Boa Viagem.</p>
          </div>
        </motion.div>

        {itens.map((it, i) => (
          <motion.div key={it.titulo} {...flip(i + 1)} className={`glass group relative overflow-hidden rounded-2xl p-3 md:col-start-2 md:flex md:items-center md:gap-5 md:rounded-card md:p-5`}>
            <span aria-hidden="true" className="pointer-events-none absolute -right-2 -bottom-4 text-[4rem] leading-none font-extrabold tracking-[-0.05em] text-white/[0.05] transition-transform duration-700 group-hover:-translate-x-2 md:text-[7rem]">
              {it.titulo.slice(0, 4)}
            </span>
            <span className="grid size-9 shrink-0 place-items-center rounded-full bg-white md:size-12">
              <img src={it.icon} alt="" className="size-6 object-contain transition-transform duration-500 group-hover:scale-110 md:size-8" />
            </span>
            <div className="md:flex-1">
              <h3 className="mt-2 text-base md:mt-0 md:text-2xl">{it.titulo}</h3>
              <p className="mt-1 hidden text-sm leading-snug text-white/70 md:block">{it.texto}</p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* fecho: 25 anos + ação */}
      <motion.div
        className="flex items-center gap-4 md:col-start-1 md:row-start-2 md:flex-col md:items-start md:justify-center"
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.35, ease }}
      >
        <p className="leading-none">
          <Counter to={25} className="text-[clamp(2rem,6vh,6rem)] font-extrabold text-white md:text-[clamp(2.5rem,9vh,6rem)]" />
          <span className="block text-sm font-semibold text-brand md:mt-1">anos de história</span>
        </p>
        <p className="hidden max-w-xs text-[0.95rem] leading-relaxed md:tall:block">
          Simulados no formato do ENEM e do SSA a partir do 9º ano, acompanhamento pedagógico no Médio e turma dedicada ao ITA e IME.
        </p>
        <EnrollButton className="btn-brand group ml-auto md:ml-0">
          Quero me inscrever <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" strokeWidth={2.5} />
        </EnrollButton>
      </motion.div>
    </div>
  )
}
