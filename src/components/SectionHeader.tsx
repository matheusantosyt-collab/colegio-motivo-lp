import type { ReactNode } from 'react'
import { Reveal } from './Reveal'
import { SplitText } from './SplitText'

type Props = {
  eyebrow: string
  parts: [string, string?][]
  lead?: ReactNode
  align?: 'left' | 'center'
  /** conteúdo opcional à direita (só no alinhamento à esquerda) */
  aside?: ReactNode
}

/**
 * Cabeçalho padrão de seção: mesma escala, mesmo ritmo em toda a página.
 * eyebrow (12px) → título (section-title) → lead (16–18px).
 */
export function SectionHeader({ eyebrow, parts, lead, align = 'left', aside }: Props) {
  const center = align === 'center'
  return (
    <Reveal
      className={`mx-auto flex max-w-6xl flex-wrap gap-x-10 gap-y-5 px-5 md:px-8 ${
        center ? 'flex-col items-center text-center' : 'items-end justify-between'
      }`}
    >
      <div className={center ? 'max-w-2xl' : 'max-w-[40rem]'}>
        <p className={`eyebrow ${center ? 'justify-center' : ''} text-eyebrow`}>{eyebrow}</p>
        <SplitText className={"section-title mt-3 text-heading"} parts={parts} />
        {center && lead && <p className={"lead mx-auto mt-4 max-w-md text-fg"}>{lead}</p>}
      </div>
      {!center && (aside ?? (lead && <p className={"lead max-w-sm text-fg"}>{lead}</p>))}
    </Reveal>
  )
}
