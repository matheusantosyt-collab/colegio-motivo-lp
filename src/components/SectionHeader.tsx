import type { ReactNode } from 'react'
import { Reveal } from './Reveal'
import { SplitText } from './SplitText'

type Props = {
  eyebrow: string
  parts: [string, string?][]
  lead?: ReactNode
  /** número editorial da seção, ex.: "01" */
  index?: string
  /** conteúdo opcional à direita, no lugar do lead */
  aside?: ReactNode
}

/**
 * Cabeçalho padrão de seção, em duas linhas:
 * 1) linha editorial — rótulo, fio que atravessa a coluna e o número da seção;
 * 2) título à esquerda e apoio à direita (com fio laranja), alinhados pela base.
 */
export function SectionHeader({ eyebrow, parts, lead, index, aside }: Props) {
  return (
    <Reveal className="mx-auto max-w-6xl px-5 md:px-8">
      <div className="flex items-center gap-4 text-heading">
        <p className="eyebrow shrink-0 text-eyebrow">{eyebrow}</p>
        <span aria-hidden="true" className="h-px flex-1 bg-gradient-to-r from-current to-transparent opacity-25" />
        {index && (
          <span aria-hidden="true" className="text-xs font-semibold tabular-nums opacity-50">
            {index}
          </span>
        )}
      </div>
      <div className="mt-4 flex flex-wrap items-end justify-between gap-x-10 gap-y-5">
        <SplitText className="section-title max-w-[40rem] text-heading" parts={parts} />
        {aside ?? (lead && <p className="lead max-w-sm border-l-2 border-brand pl-4 text-fg">{lead}</p>)}
      </div>
    </Reveal>
  )
}
