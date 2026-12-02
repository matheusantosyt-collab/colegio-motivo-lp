import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { EnrollProvider, EnrollButton } from './EnrollContext'
import { EnrollModal } from './EnrollModal'
import { content } from '../content'

function setup() {
  render(
    <EnrollProvider>
      <EnrollButton>Quero me inscrever</EnrollButton>
      <EnrollModal />
    </EnrollProvider>,
  )
  return userEvent.setup()
}

describe('EnrollModal', () => {
  it('começa fechado', () => {
    setup()
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  })

  it('abre com os 5 formulários do Atlas e o edital', async () => {
    const user = setup()
    await user.click(screen.getByRole('button', { name: 'Quero me inscrever' }))
    const dialog = screen.getByRole('dialog')
    const atlas = Array.from(dialog.querySelectorAll<HTMLAnchorElement>('a[href^="https://atlasedu.com.br/"]'))
    expect(atlas.map((a) => a.getAttribute('href'))).toEqual(content.inscricoes.map((i) => i.url))
    for (const a of atlas) expect(a.getAttribute('target')).toBe('_blank')
    expect(atlas[4].textContent).toContain('Turma Militar')
    expect(dialog.querySelector(`a[href="${content.edital}"]`)).not.toBeNull()
  })

  it('fecha com Escape e trava o scroll enquanto aberto', async () => {
    const user = setup()
    await user.click(screen.getByRole('button', { name: 'Quero me inscrever' }))
    expect(document.body.style.overflow).toBe('hidden')
    await user.keyboard('{Escape}')
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    expect(document.body.style.overflow).toBe('')
  })

  it('rola dentro da tela em celulares baixos', async () => {
    const user = setup()
    await user.click(screen.getByRole('button', { name: 'Quero me inscrever' }))
    const dialog = screen.getByRole('dialog')
    expect(dialog.className).toMatch(/max-h-\[calc\(100dvh/)
    expect(dialog.className).toMatch(/overflow-y-auto/)
  })

  it('deixa o resto da página inerte enquanto aberto (foco preso)', async () => {
    const main = document.createElement('main')
    document.body.appendChild(main)
    const user = setup()
    await user.click(screen.getByRole('button', { name: 'Quero me inscrever' }))
    expect(main.hasAttribute('inert')).toBe(true)
    await user.keyboard('{Escape}')
    expect(main.hasAttribute('inert')).toBe(false)
    main.remove()
  })

  it('fecha no botão Fechar', async () => {
    const user = setup()
    await user.click(screen.getByRole('button', { name: 'Quero me inscrever' }))
    await user.click(screen.getByRole('button', { name: 'Fechar' }))
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  })
})
