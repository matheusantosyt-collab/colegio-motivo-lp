import { motion } from 'motion/react'
import type { ReactNode } from 'react'
import { content } from '../content'

const redes = [
  { href: content.redes.instagram, label: 'Instagram' },
  { href: content.redes.facebook, label: 'Facebook' },
  { href: content.redes.youtube, label: 'YouTube' },
  { href: content.redes.linkedin, label: 'LinkedIn' },
]

const ext = { target: '_blank', rel: 'noopener noreferrer' } as const
const link = 'text-sm text-white underline decoration-white/50 underline-offset-[5px] transition hover:decoration-brand hover:text-brand'

function Col({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div>
      <h2 className="text-[0.7rem] font-semibold tracking-[0.12em] text-white/50 uppercase">{title}</h2>
      <ul className="mt-5 grid gap-4">{children}</ul>
    </div>
  )
}

const WORD = 'MOTIVO'

export function Footer() {
  return (
    <footer className="overflow-hidden bg-ink pt-24 pb-6 text-white md:pt-28">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4">
          <Col title="Contato">
            <li>
              <a href={content.contato.telefoneLink} className={link}>
                {content.contato.telefone}
              </a>
            </li>
            <li>
              <a href={`mailto:${content.contato.email}`} className={link}>
                {content.contato.email}
              </a>
            </li>
          </Col>
          <Col title="Unidades">
            {content.unidades.map((u) => (
              <li key={u.nome} className="flex flex-wrap items-baseline gap-x-2">
                <a href={u.tour_virtual} {...ext} className={link}>
                  {u.nome}
                </a>
                <a href={u.link_telefone} className="text-xs text-white/50 hover:text-white">
                  {u.telefone}
                </a>
              </li>
            ))}
          </Col>
          <Col title="Matrículas 2027">
            <li>
              <a href="#etapas" className={link}>
                Etapas de ensino
              </a>
            </li>
            <li>
              <a href={content.edital} {...ext} className={link}>
                Edital do Programa de Bolsas
              </a>
            </li>
            <li>
              <a href={content.portalAtlas} {...ext} className={link}>
                Portal Atlas (famílias matriculadas)
              </a>
            </li>
          </Col>
          <Col title="Redes">
            {redes.map((r) => (
              <li key={r.label}>
                <a href={r.href} {...ext} className={link}>
                  {r.label}
                </a>
              </li>
            ))}
          </Col>
        </div>

        <div className="mt-20 flex flex-wrap items-center gap-x-8 gap-y-4">
          <img src={content.logo} alt="Colégio Motivo" className="h-10 w-auto brightness-0 invert" width={219} height={156} />
          <span className="text-sm font-semibold text-white/70">Excelência que dá resultado · desde 2001</span>
        </div>
        <p className="mt-6 text-xs text-white/60">
          © {new Date().getFullYear()} Colégio Motivo. Todos os direitos reservados. {content.instituicao.apresentacao}
        </p>

        {/* nome da escola em escala monumental, letras distribuídas na largura */}
        {/* o gatilho fica no bloco (visível); as letras mascaradas herdam o estado */}
        <motion.p
          data-wordmark
          aria-hidden="true"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          className="mt-16 flex justify-between text-[min(19vw,14rem)] leading-[0.8] font-extrabold tracking-[-0.04em] text-white select-none md:mt-20"
        >
          {WORD.split('').map((ch, i) => (
            <span key={i} className="inline-block overflow-hidden pb-[0.04em]">
              <motion.span
                className="inline-block"
                variants={{
                  hidden: { y: '105%' },
                  show: { y: '0%', transition: { duration: 1.1, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] } },
                }}
              >
                {ch}
              </motion.span>
            </span>
          ))}
        </motion.p>
      </div>
    </footer>
  )
}
