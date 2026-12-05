import { act, fireEvent, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { EnrollProvider } from '../components/EnrollContext'
import { PAINEIS, Tela } from './Tela'
import { Resultados } from './paineis/Resultados'
import { Escola } from './paineis/Escola'
import { Etapas } from './paineis/Etapas'
import { content } from '../content'

function setup() {
  history.replaceState(null, '', '/')
  render(
    <EnrollProvider>
      <Tela />
    </EnrollProvider>,
  )
  return userEvent.setup()
}

const atual = () => screen.getAllByRole('link', { current: 'page' })[0].textContent

describe('Tela única', () => {
  it('mostra os 6 painéis nas abas e começa no Início, com a seta de voltar explicada', () => {
    setup()
    const nav = screen.getAllByRole('navigation', { name: 'Painéis' })[0]
    expect(within(nav).getAllByRole('link').map((a) => a.textContent)).toEqual(PAINEIS.map((p) => p.rotulo))
    expect(atual()).toBe('Início')
    const prev = screen.getByRole('button', { name: 'Painel anterior' })
    expect(prev).toBeDisabled()
    expect(prev).toHaveAttribute('title', 'Você já está no primeiro painel')
  })

  it('troca de painel pela seta, pela aba e pelo teclado, e atualiza o endereço', async () => {
    const user = setup()
    await user.click(screen.getByRole('button', { name: 'Próximo painel' }))
    expect(atual()).toBe('A escola')
    expect(location.hash).toBe('#escola')

    await user.click(screen.getAllByRole('link', { name: 'Unidades' })[0])
    expect(atual()).toBe('Unidades')

    act(() => {
      fireEvent.keyDown(window, { key: 'End' })
    })
    expect(atual()).toBe('Resultados')
    expect(screen.getByRole('button', { name: 'Próximo painel' })).toHaveAttribute('title', 'Este é o último painel')
  })

  it('abre direto no painel do endereço (#etapas)', () => {
    history.replaceState(null, '', '/#etapas')
    render(
      <EnrollProvider>
        <Tela />
      </EnrollProvider>,
    )
    expect(atual()).toBe('Etapas')
  })
})

describe('painéis', () => {
  it('Etapas: a etapa escolhida fica marcada e leva ao formulário dela', async () => {
    const user = userEvent.setup()
    render(<Etapas />)
    await user.click(screen.getByRole('button', { name: content.etapas[3].nome }))
    expect(screen.getByRole('button', { name: content.etapas[3].nome })).toHaveAttribute('aria-pressed', 'true')
    expect(screen.getByRole('link', { name: /Inscrever nesta etapa/ })).toHaveAttribute('href', content.etapas[3].atlasUrl)
  })

  it('Resultados não afirma aprovações nem simulados ao longo do Médio', () => {
    const { container } = render(
      <EnrollProvider>
        <Resultados />
      </EnrollProvider>,
    )
    expect(container.textContent).not.toMatch(/aprova/i)
    expect(container.textContent).not.toMatch(/ao longo do Ensino Médio/i)
  })

  it('A escola não cita fatos ausentes do material', () => {
    const { container } = render(<Escola />)
    expect(container.textContent).not.toMatch(/conhecido pelo nome/i)
  })
})
