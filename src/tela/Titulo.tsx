import { motion } from 'motion/react'
import type { ReactNode } from 'react'

const ease = [0.22, 1, 0.36, 1] as const

/** Rótulo + título de cada painel, com entrada em cascata. */
export function Titulo({ eyebrow, children, className = '', aside }: { eyebrow: string; children: ReactNode; className?: string; aside?: ReactNode }) {
  return (
    <div className={`flex flex-wrap items-end justify-between gap-x-8 gap-y-2 ${className}`}>
      <div>
        <motion.p className="eyebrow" initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6, ease }}>
          <motion.span aria-hidden="true" className="h-px w-6 origin-left bg-brand" initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 0.8, delay: 0.1, ease }} />
          {eyebrow}
        </motion.p>
        <motion.h2
          className="panel-title mt-2 md:mt-3"
          initial={{ opacity: 0, y: 18, filter: 'blur(8px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ duration: 0.8, delay: 0.08, ease }}
        >
          {children}
        </motion.h2>
      </div>
      {aside}
    </div>
  )
}
