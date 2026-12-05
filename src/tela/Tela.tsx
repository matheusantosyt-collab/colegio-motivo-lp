import { AnimatePresence, motion, useMotionTemplate, useSpring } from 'motion/react'
import { ArrowLeft, ArrowRight, Phone } from 'lucide-react'
import { useCallback, useEffect, useRef, useState, type ComponentType } from 'react'
import { EnrollButton } from '../components/EnrollContext'
import { useReady } from '../components/Loader'
import { content } from '../content'
import { Inicio } from './paineis/Inicio'
import { Escola } from './paineis/Escola'
import { Etapas } from './paineis/Etapas'
import { Programas } from './paineis/Programas'
import { Unidades } from './paineis/Unidades'
import { Resultados } from './paineis/Resultados'

export type Painel = { id: string; rotulo: string; C: ComponentType<{ ir: (id: string) => void }> }

export const PAINEIS: Painel[] = [
  { id: 'inicio', rotulo: 'Início', C: Inicio },
  { id: 'escola', rotulo: 'A escola', C: Escola },
  { id: 'etapas', rotulo: 'Etapas', C: Etapas },
  { id: 'programas', rotulo: 'Programas', C: Programas },
  { id: 'unidades', rotulo: 'Unidades', C: Unidades },
  { id: 'resultados', rotulo: 'Resultados', C: Resultados },
]

const ease = [0.22, 1, 0.36, 1] as const
const pad = (n: number) => String(n).padStart(2, '0')
const fromHash = () => Math.max(0, PAINEIS.findIndex((p) => `#${p.id}` === location.hash))

/** Bloqueia gestos repetidos enquanto a troca de painel acontece. */
const LOCK_MS = 850

/**
 * Site em tela única: cabeçalho, palco e barra inferior ocupam exatamente a janela.
 * Os painéis trocam no lugar (abas, setas, teclado, roda do mouse ou deslize),
 * e o endereço (#etapas, #unidades…) acompanha, para dar para compartilhar e voltar.
 */
export function Tela() {
  const ready = useReady()
  const [[atual, dir], set] = useState<[number, number]>(() => [fromHash(), 0])
  const lock = useRef(0)
  const tabsRef = useRef<HTMLDivElement>(null)
  const touch = useRef<{ x: number; y: number } | null>(null)

  const go = useCallback((i: number) => {
    if (i < 0 || i >= PAINEIS.length) return
    lock.current = performance.now()
    set(([a]) => (i === a ? [a, 0] : [i, i > a ? 1 : -1]))
  }, [])
  const step = useCallback((d: number) => set(([a, prevDir]) => {
    const i = a + d
    if (i < 0 || i >= PAINEIS.length) return [a, prevDir]
    lock.current = performance.now()
    return [i, d]
  }), [])
  const ir = useCallback((id: string) => go(PAINEIS.findIndex((p) => p.id === id)), [go])

  // endereço acompanha o painel; voltar/avançar do navegador também troca
  useEffect(() => {
    const id = `#${PAINEIS[atual].id}`
    if (location.hash !== id) history.replaceState(null, '', atual === 0 && !location.hash ? location.pathname + location.search : id)
    // aba ativa visível na fileira do celular
    const row = tabsRef.current
    const tab = row?.querySelector<HTMLElement>('[aria-current="page"]')
    if (row && tab && row.scrollTo) row.scrollTo({ left: tab.offsetLeft - row.clientWidth / 2 + tab.clientWidth / 2, behavior: 'smooth' })
  }, [atual])
  useEffect(() => {
    const onHash = () => go(fromHash())
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [go])

  // teclado e roda do mouse trocam de painel (sem rolar a página)
  useEffect(() => {
    const modalOpen = () => !!document.querySelector('[role="dialog"]')
    const free = () => performance.now() - lock.current > LOCK_MS
    const onKey = (e: KeyboardEvent) => {
      if (modalOpen() || e.altKey || e.ctrlKey || e.metaKey) return
      if (e.target instanceof Element && e.target.closest('input, textarea, select')) return
      if (['ArrowRight', 'ArrowDown', 'PageDown'].includes(e.key)) { e.preventDefault(); step(1) }
      if (['ArrowLeft', 'ArrowUp', 'PageUp'].includes(e.key)) { e.preventDefault(); step(-1) }
      if (e.key === 'Home') go(0)
      if (e.key === 'End') go(PAINEIS.length - 1)
    }
    const onWheel = (e: WheelEvent) => {
      if (modalOpen() || Math.abs(e.deltaY) < 24 || !free()) return
      step(e.deltaY > 0 ? 1 : -1)
    }
    window.addEventListener('keydown', onKey)
    window.addEventListener('wheel', onWheel, { passive: true })
    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('wheel', onWheel)
    }
  }, [go, step])

  // luz que segue o cursor
  const mx = useSpring(50, { stiffness: 40, damping: 20 })
  const my = useSpring(40, { stiffness: 40, damping: 20 })
  const glow = useMotionTemplate`radial-gradient(700px circle at ${mx}% ${my}%, oklch(0.72 0.17 50 / 0.16), transparent 60%)`

  const P = PAINEIS[atual]
  const first = atual === 0
  const last = atual === PAINEIS.length - 1

  return (
    <div
      className="grain relative isolate flex h-dvh flex-col overflow-hidden bg-ink text-white/75"
      onPointerMove={(e) => {
        if (e.pointerType !== 'mouse') return
        mx.set((e.clientX / innerWidth) * 100)
        my.set((e.clientY / innerHeight) * 100)
      }}
    >
      {/* fundo vivo */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <span className="blob -top-[20vmax] -left-[16vmax] w-[60vmax]" style={{ background: 'radial-gradient(closest-side, oklch(0.42 0.16 272 / 0.75), transparent)' }} />
        <span className="blob top-[20vh] -right-[22vmax] w-[58vmax]" style={{ background: 'radial-gradient(closest-side, oklch(0.6 0.17 45 / 0.32), transparent)', animationDuration: '19s', animationDelay: '-6s', ['--dx' as string]: '-14vmax', ['--dy' as string]: '8vmax' }} />
        <span className="blob -bottom-[30vmax] left-[25vw] w-[55vmax]" style={{ background: 'radial-gradient(closest-side, oklch(0.36 0.13 262 / 0.7), transparent)', animationDuration: '23s', animationDelay: '-12s', ['--dx' as string]: '12vmax', ['--dy' as string]: '-10vmax' }} />
        <motion.div className="absolute inset-0" style={{ background: glow }} />
        <div className="absolute inset-0 opacity-60 [background-image:radial-gradient(circle,oklch(1_0_0/0.07)_1px,transparent_1.6px)] [background-size:26px_26px] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_45%,#000_20%,transparent_75%)]" />
      </div>

      {/* cabeçalho: logo, abas e a ação principal (sempre no mesmo lugar) */}
      <header className="relative z-20 flex shrink-0 items-center gap-4 px-4 pt-3 pb-2 md:px-8 md:pt-5">
        <button type="button" onClick={() => go(0)} aria-label="Colégio Motivo — início" className="shrink-0">
          <img src={content.logo} alt="" className="h-8 w-auto brightness-0 invert md:h-9" width={219} height={156} />
        </button>
        <nav aria-label="Painéis" className="mx-auto hidden md:block">
          <ul className="glass flex gap-1 rounded-full p-1">
            {PAINEIS.map((p, i) => (
              <li key={p.id}>
                <a
                  href={`#${p.id}`}
                  aria-current={i === atual ? 'page' : undefined}
                  onClick={(e) => { e.preventDefault(); go(i) }}
                  className={`relative block rounded-full px-4 py-2 text-sm font-semibold transition-colors ${i === atual ? 'text-ink' : 'text-white/75 hover:text-white'}`}
                >
                  {i === atual && <motion.span layoutId="aba" className="absolute inset-0 -z-10 rounded-full bg-cream" transition={{ type: 'spring', stiffness: 380, damping: 32 }} />}
                  {p.rotulo}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <EnrollButton className="btn-brand shine ml-auto shrink-0 px-4 py-2.5 text-sm md:ml-0 md:px-6 md:py-3">
          Inscreva-se
        </EnrollButton>
      </header>

      {/* abas no celular: fileira que desliza para os lados */}
      <nav aria-label="Painéis" className="relative z-20 shrink-0 md:hidden">
        <div ref={tabsRef} className="no-scrollbar flex gap-1.5 overflow-x-auto px-4 pb-2">
          {PAINEIS.map((p, i) => (
            <a
              key={p.id}
              href={`#${p.id}`}
              aria-current={i === atual ? 'page' : undefined}
              onClick={(e) => { e.preventDefault(); go(i) }}
              className={`shrink-0 rounded-full border px-3.5 py-1.5 text-[0.8rem] font-semibold transition ${i === atual ? 'border-cream bg-cream text-ink' : 'border-white/15 text-white/75'}`}
            >
              {p.rotulo}
            </a>
          ))}
        </div>
      </nav>

      {/* palco */}
      <main
        className="relative z-10 min-h-0 flex-1"
        onTouchStart={(e) => { touch.current = { x: e.touches[0].clientX, y: e.touches[0].clientY } }}
        onTouchEnd={(e) => {
          const s = touch.current
          touch.current = null
          if (!s) return
          const dx = e.changedTouches[0].clientX - s.x
          const dy = e.changedTouches[0].clientY - s.y
          if (Math.max(Math.abs(dx), Math.abs(dy)) < 60) return
          // deslize horizontal ou vertical, o que for dominante
          const d = Math.abs(dx) > Math.abs(dy) ? -dx : -dy
          step(d > 0 ? 1 : -1)
        }}
      >
        <h2 className="sr-only" aria-live="polite">{`${P.rotulo} — ${atual + 1} de ${PAINEIS.length}`}</h2>
        {ready && (
          <AnimatePresence mode="wait" initial={false} custom={dir}>
            <motion.section
              key={P.id}
              id={P.id}
              aria-label={P.rotulo}
              custom={dir}
              variants={{
                in: (d: number) => ({ opacity: 0, y: d * 50, filter: 'blur(10px)' }),
                show: { opacity: 1, y: 0, filter: 'blur(0px)' },
                out: (d: number) => ({ opacity: 0, y: d * -40, filter: 'blur(8px)' }),
              }}
              initial="in"
              animate="show"
              exit="out"
              transition={{ duration: 0.5, ease }}
              className="absolute inset-0"
            >
              <P.C ir={ir} />
            </motion.section>
          </AnimatePresence>
        )}
      </main>

      {/* barra inferior: progresso, setas e contato */}
      <footer className="relative z-20 flex shrink-0 items-center gap-3 px-4 pt-2 pb-[max(0.75rem,env(safe-area-inset-bottom))] md:gap-6 md:px-8 md:pb-5">
        <div className="flex min-w-0 flex-1 items-center gap-3 md:max-w-md">
          <p className="shrink-0 text-xs font-semibold text-white tabular-nums">
            {pad(atual + 1)} <span className="text-white/45">de {pad(PAINEIS.length)}</span>
          </p>
          <div className="flex flex-1 gap-1" role="group" aria-label="Ir para o painel">
            {PAINEIS.map((p, i) => (
              <button
                key={p.id}
                type="button"
                aria-label={`${pad(i + 1)} — ${p.rotulo}`}
                aria-current={i === atual ? 'step' : undefined}
                onClick={() => go(i)}
                className="group h-6 flex-1"
              >
                <span className={`block rounded-full transition-all duration-500 ${i === atual ? 'h-[5px] bg-brand' : i < atual ? 'h-[3px] bg-white/50' : 'h-[3px] bg-white/15 group-hover:bg-white/35'}`} />
              </button>
            ))}
          </div>
        </div>

        <div className="flex shrink-0 gap-1.5">
          <button type="button" aria-label="Painel anterior" title={first ? 'Você já está no primeiro painel' : undefined} disabled={first} onClick={() => step(-1)} className="glass grid size-10 place-items-center rounded-full text-white transition hover:bg-white/15 disabled:opacity-30">
            <ArrowLeft className="size-4" strokeWidth={2.25} />
          </button>
          <button type="button" aria-label="Próximo painel" title={last ? 'Este é o último painel' : undefined} disabled={last} onClick={() => step(1)} className="grid size-10 place-items-center rounded-full bg-cream text-ink transition hover:bg-white disabled:bg-white/10 disabled:text-white disabled:opacity-30">
            <ArrowRight className="size-4" strokeWidth={2.25} />
          </button>
        </div>

        <div className="ml-auto hidden items-center gap-4 text-sm font-semibold md:flex">
          <a href={content.contato.telefoneLink} className="inline-flex items-center gap-2 text-white/80 hover:text-white">
            <Phone className="size-4 text-brand" strokeWidth={2.25} /> {content.contato.telefone}
          </a>
          <a href={content.redes.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram do Colégio Motivo" className="glass grid size-10 place-items-center rounded-full text-white hover:bg-white/15">
            <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth={2.25} aria-hidden="true">
              <rect x="3" y="3" width="18" height="18" rx="5" />
              <circle cx="12" cy="12" r="4" />
              <circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" />
            </svg>
          </a>
        </div>
        <a href={content.contato.telefoneLink} aria-label={`Ligar para o Colégio Motivo: ${content.contato.telefone}`} className="glass grid size-10 shrink-0 place-items-center rounded-full text-brand md:hidden">
          <Phone className="size-4" strokeWidth={2.25} />
        </a>
      </footer>
    </div>
  )
}
