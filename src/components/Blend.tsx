/** Faixa de transição: degradê vertical (em oklch) da cor de baixo de uma seção para a cor de cima da próxima. */
export function Blend({ from, to, className = 'h-24 md:h-36' }: { from: string; to: string; className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`-my-px ${className}`}
      style={{ background: `linear-gradient(180deg in oklch, ${from}, ${to})` }}
    />
  )
}
