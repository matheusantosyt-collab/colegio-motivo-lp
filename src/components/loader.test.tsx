import { act, render, screen } from '@testing-library/react'
import { Blend } from './Blend'
import { LoaderProvider, useReady } from './Loader'

function Probe() {
  return <p>{useReady() ? 'pronto' : 'carregando'}</p>
}

describe('Blend', () => {
  it('faz um degradê vertical em oklab (sem desvio de matiz) entre as duas cores', () => {
    const { container } = render(<Blend from="var(--color-cream)" to="var(--color-ink)" />)
    const el = container.firstElementChild as HTMLElement
    expect(el.getAttribute('aria-hidden')).toBe('true')
    expect(el.style.background).toContain('in oklab')
    expect(el.style.background).toContain('var(--color-cream)')
    expect(el.style.background).toContain('var(--color-ink)')
  })
})

describe('Loader', () => {
  it('sem provider, a página já está pronta (testes e componentes isolados)', () => {
    render(<Probe />)
    expect(screen.getByText('pronto')).toBeInTheDocument()
  })

  it('mostra a tela de carregamento e libera a página quando termina', async () => {
    vi.useFakeTimers()
    render(
      <LoaderProvider minDuration={300} maxDuration={2000} assets={[]}>
        <Probe />
      </LoaderProvider>,
    )
    expect(screen.getByRole('status')).toBeInTheDocument()
    expect(screen.getByText('carregando')).toBeInTheDocument()
    expect(document.body.style.overflow).toBe('hidden')
    await act(async () => {
      await vi.advanceTimersByTimeAsync(2500)
    })
    expect(screen.getByText('pronto')).toBeInTheDocument()
    expect(document.body.style.overflow).toBe('')
    vi.useRealTimers()
  })
})
