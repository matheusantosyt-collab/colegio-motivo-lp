import { useEffect, useRef } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowUpRight, FileText, Phone, X } from 'lucide-react'
import { useEnroll } from './EnrollContext'
import { content } from '../content'

const notas: Record<string, string> = {
  'Educação Infantil': 'Para crianças pequenas, primeiras descobertas',
  'Fundamental | Anos Iniciais': '1º ao 5º ano',
  'Fundamental | Anos Finais': '6º ao 9º ano',
  'Ensino Médio': '1ª à 3ª série',
  'Turma Militar': 'Pré-ITA/IME · Unidade Boa Viagem',
}

export function EnrollModal() {
  const { isOpen, close } = useEnroll()
  const dialogRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!isOpen) return
    const previous = document.activeElement as HTMLElement | null
    document.body.style.overflow = 'hidden'
    // foco preso: o resto da página fica inerte
    const behind = Array.from(document.querySelectorAll<HTMLElement>('main, header, footer'))
    behind.forEach((el) => el.setAttribute('inert', ''))
    dialogRef.current?.focus()
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && close()
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      behind.forEach((el) => el.removeAttribute('inert'))
      window.removeEventListener('keydown', onKey)
      previous?.focus()
    }
  }, [isOpen, close])

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-50 grid place-items-end p-3 sm:place-items-center sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <div className="absolute inset-0 bg-ink/60 backdrop-blur-sm" onClick={close} aria-hidden="true" />
          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="enroll-title"
            tabIndex={-1}
            className="relative max-h-[calc(100dvh-1.5rem)] w-full max-w-lg overflow-y-auto overscroll-contain rounded-[28px] bg-cream p-2 shadow-2xl outline-none sm:max-h-[calc(100dvh-3rem)]"
            initial={{ y: 40, scale: 0.97 }}
            animate={{ y: 0, scale: 1 }}
            exit={{ y: 30, scale: 0.98 }}
            transition={{ type: 'spring', stiffness: 380, damping: 32 }}
          >
            {/* raio interno = 28 - 8 = 20 */}
            <div className="relative overflow-hidden rounded-[20px] bg-ink px-6 pt-6 pb-7 text-white">
              <div
                className="pointer-events-none absolute -top-16 -right-10 size-48 rounded-full opacity-60 blur-2xl"
                style={{ background: 'radial-gradient(circle in oklch, var(--color-brand), transparent 70%)' }}
              />
              <button
                type="button"
                onClick={close}
                aria-label="Fechar"
                className="absolute top-4 right-4 grid size-9 place-items-center rounded-full bg-white/10 transition hover:bg-white/20"
              >
                <X className="size-4" strokeWidth={2.25} />
              </button>
              <p className="eyebrow text-brand">Inscrições 2027</p>
              <h2 id="enroll-title" className="mt-2 text-2xl text-white">
                Escolha a etapa do seu filho
              </h2>
              <p className="mt-1.5 text-sm text-white/70">
                Você segue para o formulário oficial de pré-inscrição no Atlas.
              </p>
            </div>

            <ul className="mt-2 grid gap-1.5">
              {content.inscricoes.map((i) => (
                <li key={i.rotulo}>
                  <a
                    href={i.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group hairline flex items-center gap-4 rounded-[20px] bg-white px-5 py-3.5 transition hover:border-brand/40 hover:bg-brand-soft/40"
                  >
                    <span className="flex-1">
                      <span className="block font-semibold text-ink">{i.rotulo.replace(' | ', ' · ')}</span>
                      <span className="block text-xs text-text">{notas[i.rotulo]}</span>
                    </span>
                    <span className="grid size-9 place-items-center rounded-full bg-sand text-navy transition group-hover:bg-brand group-hover:text-white">
                      <ArrowUpRight className="size-4" strokeWidth={2.5} />
                    </span>
                  </a>
                </li>
              ))}
            </ul>

            <div className="mt-2 flex flex-col gap-1.5 sm:flex-row">
              <a
                href={content.edital}
                target="_blank"
                rel="noopener noreferrer"
                className="hairline flex flex-1 items-center justify-center gap-2 rounded-[20px] bg-white px-4 py-3 text-sm font-semibold text-navy hover:bg-sand"
              >
                <FileText className="size-4" strokeWidth={2.25} /> Edital do Programa de Bolsas
              </a>
              <a
                href={content.contato.telefoneLink}
                className="hairline flex flex-1 items-center justify-center gap-2 rounded-[20px] bg-white px-4 py-3 text-sm font-semibold text-navy hover:bg-sand"
              >
                <Phone className="size-4" strokeWidth={2.25} /> {content.contato.telefone}
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
