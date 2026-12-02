import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Menu, X } from 'lucide-react'
import { EnrollButton } from './EnrollContext'
import { content } from '../content'

const links = [
  { href: '#etapas', label: 'Etapas' },
  { href: '#programas', label: 'Programas' },
  { href: '#unidades', label: 'Unidades' },
]

/** Troca de ícone com desfoque rápido */
function SwapIcon({ open }: { open: boolean }) {
  return (
    <AnimatePresence mode="popLayout" initial={false}>
      <motion.span
        key={open ? 'x' : 'menu'}
        initial={{ opacity: 0, filter: 'blur(4px)', scale: 0.8 }}
        animate={{ opacity: 1, filter: 'blur(0px)', scale: 1 }}
        exit={{ opacity: 0, filter: 'blur(4px)', scale: 0.8 }}
        transition={{ duration: 0.18 }}
        className="grid place-items-center"
      >
        {open ? <X className="size-5" strokeWidth={2.25} /> : <Menu className="size-5" strokeWidth={2.25} />}
      </motion.span>
    </AnimatePresence>
  )
}

export function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const solid = scrolled || open

  return (
    <header className="fixed inset-x-0 top-0 z-40 px-3 pt-3">
      <nav
        aria-label="Principal"
        className={`mx-auto flex max-w-6xl items-center justify-between gap-4 rounded-full py-2 pr-2 pl-5 transition-all duration-500 ${
          solid ? 'hairline-light bg-ink/85 shadow-lg shadow-ink/20 backdrop-blur-xl' : 'border border-transparent'
        }`}
      >
        <a href="#topo" className="flex items-center" aria-label="Colégio Motivo — início">
          {/* logo azul vira branco sobre fundo escuro */}
          <img src={content.logo} alt="" className="h-9 w-auto brightness-0 invert" width={219} height={156} />
        </a>

        <ul className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="rounded-full px-4 py-2 text-sm font-medium text-white/85 transition hover:bg-white/10 hover:text-white">
                {l.label}
              </a>
            </li>
          ))}
          <li>
            <a
              href={content.portalAtlas}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full px-4 py-2 text-sm font-medium text-white/85 transition hover:bg-white/10 hover:text-white"
            >
              Portal Atlas
            </a>
          </li>
        </ul>

        <div className="flex items-center gap-2">
          <EnrollButton className="btn-brand !px-5 !py-2.5 text-sm">Inscreva-se</EnrollButton>
          <button
            type="button"
            className="grid size-10 place-items-center rounded-full bg-white/10 text-white md:hidden"
            aria-label={open ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            <SwapIcon open={open} />
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.ul
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="hairline-light mx-auto mt-2 grid max-w-6xl gap-1 rounded-[28px] bg-ink-raised/95 p-2 backdrop-blur-xl md:hidden"
          >
            {[...links, { href: content.portalAtlas, label: 'Portal Atlas' }].map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  {...(l.href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  className="block rounded-[20px] px-5 py-3.5 font-medium text-white hover:bg-white/10"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </header>
  )
}
