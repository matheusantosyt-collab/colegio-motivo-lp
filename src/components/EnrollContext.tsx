import { createContext, useCallback, useContext, useMemo, useState, type ComponentProps, type ReactNode } from 'react'

type Enroll = { isOpen: boolean; open: () => void; close: () => void }

const Ctx = createContext<Enroll | null>(null)

export function EnrollProvider({ children }: { children: ReactNode }) {
  const [isOpen, setOpen] = useState(false)
  const open = useCallback(() => setOpen(true), [])
  const close = useCallback(() => setOpen(false), [])
  const value = useMemo(() => ({ isOpen, open, close }), [isOpen, open, close])
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

export function useEnroll() {
  const ctx = useContext(Ctx)
  if (!ctx) throw new Error('useEnroll precisa de <EnrollProvider>')
  return ctx
}

/** Botão que abre o modal de matrícula. */
export function EnrollButton({ onClick, type = 'button', ...props }: ComponentProps<'button'>) {
  const { open } = useEnroll()
  return (
    <button
      type={type}
      aria-haspopup="dialog"
      onClick={(e) => {
        onClick?.(e)
        open()
      }}
      {...props}
    />
  )
}
