import { Mail, Phone } from 'lucide-react'
import { content } from '../content'

const redes = [
  { href: content.redes.instagram, label: 'Instagram' },
  { href: content.redes.facebook, label: 'Facebook' },
  { href: content.redes.youtube, label: 'YouTube' },
  { href: content.redes.linkedin, label: 'LinkedIn' },
]

export function Footer() {
  return (
    <footer className="bg-ink px-5 pt-20 pb-10 text-white/75">
      <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-[1.3fr_1fr_1fr]">
        <div>
          <img src={content.logo} alt="Colégio Motivo" className="h-12 w-auto brightness-0 invert" width={219} height={156} />
          <p className="mt-5 max-w-sm text-sm leading-relaxed">{content.instituicao.apresentacao}</p>
          <div className="mt-6 grid gap-2 text-sm">
            <a href={content.contato.telefoneLink} className="flex items-center gap-2 hover:text-white">
              <Phone className="size-4 text-brand" strokeWidth={2} /> {content.contato.telefone}
            </a>
            <a href={`mailto:${content.contato.email}`} className="flex items-center gap-2 hover:text-white">
              <Mail className="size-4 text-brand" strokeWidth={2} /> {content.contato.email}
            </a>
          </div>
        </div>

        <div>
          <h2 className="text-sm font-semibold tracking-[0.14em] text-white uppercase">Unidades</h2>
          <ul className="mt-4 grid gap-3 text-sm">
            {content.unidades.map((u) => (
              <li key={u.nome}>
                <span className="block font-medium text-white">{u.nome}</span>
                <a href={u.link_telefone} className="hover:text-white">{u.telefone}</a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-sm font-semibold tracking-[0.14em] text-white uppercase">Acesso rápido</h2>
          <ul className="mt-4 grid gap-2 text-sm">
            <li><a href="#etapas" className="hover:text-white">Etapas de ensino</a></li>
            <li><a href={content.edital} target="_blank" rel="noopener noreferrer" className="hover:text-white">Edital do Programa de Bolsas</a></li>
            <li><a href={content.portalAtlas} target="_blank" rel="noopener noreferrer" className="hover:text-white">Portal Atlas (famílias matriculadas)</a></li>
          </ul>
          <ul className="mt-6 flex flex-wrap gap-2">
            {redes.map((r) => (
              <li key={r.label}>
                <a
                  href={r.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hairline-light inline-block rounded-full bg-ink-raised px-4 py-2 text-xs font-semibold text-white transition hover:bg-brand"
                >
                  {r.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <p className="mx-auto mt-16 max-w-6xl border-t border-white/10 pt-6 text-xs text-white/50">
        © {new Date().getFullYear()} Colégio Motivo. Todos os direitos reservados.
      </p>
    </footer>
  )
}
