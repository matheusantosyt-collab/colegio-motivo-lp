import { AnimatePresence, animate, motion, useMotionValue, useTransform } from 'motion/react'
import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from 'react'

const ReadyCtx = createContext(true)
/** true quando a tela de carregamento já saiu (ou não existe). */
export const useReady = () => useContext(ReadyCtx)

type Props = {
  children: ReactNode
  /** imagens críticas do primeiro quadro, carregadas antes de liberar */
  assets?: string[]
  minDuration?: number
  maxDuration?: number
}

const ease = [0.76, 0, 0.24, 1] as const

export function LoaderProvider({ children, assets = [], minDuration = 1400, maxDuration = 6000 }: Props) {
  const [ready, setReady] = useState(false)
  const progress = useMotionValue(0)
  const pct = useTransform(progress, (v) => `${Math.round(v * 100)}`)
  const bar = useTransform(progress, (v) => v)
  const target = useRef(0)

  useEffect(() => {
    document.body.style.overflow = 'hidden'
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual'
    window.scrollTo(0, 0)

    const start = performance.now()
    const tasks: Promise<unknown>[] = assets.map(
      (src) =>
        new Promise<void>((res) => {
          const img = new Image()
          img.onload = img.onerror = () => res()
          img.src = src
        }),
    )
    if (document.fonts?.ready) tasks.push(document.fonts.ready)
    if (document.readyState !== 'complete') tasks.push(new Promise((r) => window.addEventListener('load', r, { once: true })))

    const total = Math.max(tasks.length, 1)
    let done = 0
    const bump = () => {
      done++
      target.current = Math.min(done / total, 1)
      animate(progress, target.current * 0.92, { duration: 0.5, ease: 'easeOut' })
    }
    tasks.forEach((t) => t.then(bump))
    // avanço "falso" suave enquanto espera, para nunca parecer travado
    animate(progress, 0.35, { duration: 0.8, ease: 'easeOut' })

    let cancelled = false
    const finish = () => {
      if (cancelled) return
      cancelled = true
      animate(progress, 1, { duration: 0.35, ease: 'easeOut' })
      setTimeout(() => {
        document.body.style.overflow = ''
        setReady(true)
      }, 380)
    }
    const safety = setTimeout(finish, maxDuration)
    Promise.all(tasks).then(() => {
      const wait = Math.max(0, minDuration - (performance.now() - start))
      setTimeout(finish, wait)
    })
    return () => {
      cancelled = true
      clearTimeout(safety)
      document.body.style.overflow = ''
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <ReadyCtx.Provider value={ready}>
      {children}
      <AnimatePresence>
        {!ready && (
          <motion.div
            key="loader"
            role="status"
            aria-live="polite"
            aria-label="Carregando a página"
            className="grain fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-ink text-white"
            exit={{ clipPath: 'inset(0 0 100% 0 round 0 0 40px 40px)' }}
            initial={{ clipPath: 'inset(0 0 0% 0 round 0 0 0px 0px)' }}
            transition={{ duration: 0.9, ease }}
          >
            {/* brilho de fundo */}
            <div
              aria-hidden="true"
              className="absolute size-[60vmax] rounded-full opacity-40 blur-3xl"
              style={{ background: 'radial-gradient(circle in oklch, var(--color-brand), transparent 65%)' }}
            />

            <motion.div
              className="relative flex flex-col items-center"
              exit={{ y: -60, opacity: 0 }}
              transition={{ duration: 0.5, ease }}
            >
              {/* laço da marca desenhado */}
              <svg viewBox="0 0 120 70" className="h-16 w-28 text-brand" aria-hidden="true">
                <motion.path
                  d="M10 58 C 10 20, 50 8, 60 30 C 68 48, 40 60, 38 40 C 36 18, 70 6, 92 18 C 114 30, 110 60, 84 60"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="7"
                  strokeLinecap="round"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 1.2, ease: 'easeInOut' }}
                />
              </svg>
              <img
                src="assets/marca/logo-motivo-colored-c2ad32d.png"
                alt=""
                className="mt-2 h-10 w-auto brightness-0 invert"
                width={219}
                height={156}
              />
              <p className="mt-10 flex items-baseline font-bold tabular-nums">
                <motion.span className="text-6xl tracking-tight md:text-7xl">{pct}</motion.span>
                <span className="ml-1 text-xl text-brand">%</span>
              </p>
              <div className="mt-4 h-[3px] w-48 overflow-hidden rounded-full bg-white/12">
                <motion.div className="h-full origin-left rounded-full bg-brand" style={{ scaleX: bar }} />
              </div>
              <p className="mt-4 text-xs font-semibold tracking-[0.3em] text-white/60 uppercase">Inscrições 2027</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </ReadyCtx.Provider>
  )
}
