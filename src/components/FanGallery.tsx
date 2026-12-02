import { motion } from 'motion/react'
import { useState } from 'react'

type Item = { src: string; legenda: string }

/** Fotos abertas em leque, como cartas na mão. Abrem mais no hover; a foto apontada sobe. */
export function FanGallery({ items }: { items: Item[] }) {
  const [hover, setHover] = useState<number | null>(null)
  const [open, setOpen] = useState(false)
  const mid = (items.length - 1) / 2

  return (
    <div
      className="relative mx-auto h-[300px] w-full max-w-6xl sm:h-[380px] md:h-[440px] lg:h-[500px]"
      onPointerEnter={() => setOpen(true)}
      onPointerLeave={() => {
        setOpen(false)
        setHover(null)
      }}
    >
      {/* o leque inteiro encolhe no celular */}
      <div className="absolute bottom-0 left-1/2 origin-bottom scale-[0.5] sm:scale-[0.68] md:scale-[0.82] lg:scale-[1.15]">
        {items.map((it, i) => {
          const t = i - mid
          const lifted = hover === i
          const spread = open ? 1.22 : 1
          return (
            <motion.figure
              key={it.src}
              className="absolute bottom-0 -ml-[115px] w-[230px] origin-bottom cursor-pointer"
              style={{ zIndex: lifted ? 50 : 10 + i }}
              initial={{ x: 0, y: 40, rotate: 0, opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, margin: '-80px' }}
              animate={{
                x: t * 118 * spread,
                y: (lifted ? -46 : 0) + t * t * 16,
                rotate: lifted ? 0 : t * 9 * spread,
                scale: lifted ? 1.1 : 1,
              }}
              transition={{ type: 'spring', stiffness: 180, damping: 20, delay: open || hover !== null ? 0 : i * 0.05 }}
              onPointerEnter={() => setHover(i)}
              onPointerLeave={() => setHover(null)}
              onTap={() => setHover((h) => (h === i ? null : i))}
            >
              <div className="rounded-card bg-white p-2 shadow-2xl shadow-black/40">
                <img
                  src={it.src}
                  alt={it.legenda}
                  loading="lazy"
                  draggable={false}
                  className="aspect-[3/4] w-full rounded-inner object-cover"
                />
              </div>
              <motion.figcaption
                animate={{ opacity: lifted ? 1 : 0, y: lifted ? 0 : 8 }}
                className="absolute inset-x-0 -bottom-10 text-center text-sm font-semibold whitespace-nowrap text-heading"
              >
                {it.legenda}
              </motion.figcaption>
            </motion.figure>
          )
        })}
      </div>
    </div>
  )
}
