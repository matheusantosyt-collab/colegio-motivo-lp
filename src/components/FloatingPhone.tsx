import { Phone } from 'lucide-react'
import { content } from '../content'

export function FloatingPhone() {
  return (
    <a
      href={content.contato.telefoneLink}
      aria-label={`Ligar para o Colégio Motivo: ${content.contato.telefone}`}
      className="group fixed right-4 bottom-4 z-30 flex items-center gap-2 rounded-full bg-brand-strong p-3.5 text-white shadow-xl shadow-brand/30 transition hover:pr-5 sm:right-6 sm:bottom-6"
    >
      <span className="absolute inset-0 -z-10 animate-ping rounded-full bg-brand/40 [animation-duration:2.4s]" aria-hidden="true" />
      <Phone className="size-5" strokeWidth={2.25} />
      <span className="hidden max-w-0 overflow-hidden text-sm font-semibold whitespace-nowrap transition-all duration-300 group-hover:max-w-40 sm:inline">
        {content.contato.telefone}
      </span>
    </a>
  )
}
