/**
 * Transição contínua entre seções: degradê vertical (oklch) que se sobrepõe ao
 * respiro inferior de uma seção e ao superior da próxima — a cor flui sem somar espaço.
 * Em oklab (não oklch): entre creme e marinho o matiz em oklch passaria pelo verde/ciano.
 */
export function Blend({ from, to, size = 'lg' }: { from: string; to: string; size?: 'lg' | 'sm' }) {
  const cls = size === 'lg' ? 'h-40 -my-20 md:h-48 md:-my-24' : 'h-24 -my-12 md:h-32 md:-my-16'
  return (
    <div
      aria-hidden="true"
      className={`blend pointer-events-none relative z-[1] ${cls}`}
      style={{ background: `linear-gradient(180deg in oklab, ${from}, ${to})` }}
    />
  )
}
