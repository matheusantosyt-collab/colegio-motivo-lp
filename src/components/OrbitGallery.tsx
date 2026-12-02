/** Anel 3D de fotos girando devagar (decorativo). O giro pausa fora da tela via pauseOffscreen. */
export function OrbitGallery({ images, className = '' }: { images: string[]; className?: string }) {
  const step = 360 / images.length
  return (
    <div aria-hidden="true" className={`pointer-events-none [perspective:1600px] ${className}`}>
      <div className="orbit-ring relative mx-auto h-[var(--card-h)] w-[var(--card-w)]" style={{ transformStyle: 'preserve-3d' }}>
        {images.map((src, i) => (
          <div
            key={src + i}
            data-orbit-face
            className="absolute inset-0 overflow-hidden rounded-[22px] border border-white/15 bg-ink-raised shadow-2xl shadow-black/40"
            style={{ transform: `rotateY(${i * step}deg) translateZ(var(--radius))` }}
          >
            <img src={src} alt="" loading="lazy" draggable={false} className="size-full object-cover" />
          </div>
        ))}
      </div>
    </div>
  )
}
