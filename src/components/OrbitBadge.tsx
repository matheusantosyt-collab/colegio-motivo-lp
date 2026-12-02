import type { ReactNode } from 'react'

/** Selo circular com texto girando em volta (SVG textPath). */
export function OrbitBadge({ text, children, className = '' }: { text: string; children?: ReactNode; className?: string }) {
  return (
    <div className={`relative grid aspect-square place-items-center ${className}`}>
      <svg viewBox="0 0 200 200" className="orbit-spin absolute inset-0 size-full" aria-hidden="true">
        <defs>
          <path id="orbit-path" d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" />
        </defs>
        <text className="fill-current text-[13px] font-semibold uppercase">
          <textPath href="#orbit-path" textLength="486" lengthAdjust="spacing">{text}</textPath>
        </text>
      </svg>
      <div className="relative">{children}</div>
    </div>
  )
}
