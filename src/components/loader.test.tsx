import { act, render, screen } from '@testing-library/react'
import { LoaderProvider, useReady } from './Loader'

function Probe() {
  return <p>{useReady() ? 'pronto' : 'carregando'}</p>
}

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
