/**
 * Transição contínua entre seções: degradê vertical (oklch) que se sobrepõe ao
 * respiro inferior de uma seção e ao superior da próxima — a cor flui sem somar espaço.
 * Em oklab (não oklch): entre creme e marinho o matiz em oklch passaria pelo verde/ciano.
 */
export function Blend({ from, to, size = 'lg' }: { from: string; to: string; size?: 'lg' | 'sm' }) {
  const cls = size === 'lg' ? 'h-32 -my-16 md:h-40 md:-my-20' : 'h-20 -my-10 md:h-28 md:-my-14'
  return (
    <div
      aria-hidden="true"
      className={`blend pointer-events-none relative z-[1] ${cls}`}
      style={{ background: `linear-gradient(180deg in oklab, ${from}, ${to})` }}
    />
  )
}
