import { render, screen } from '@testing-library/react'
import { SplitText } from './SplitText'
import { Counter } from './Counter'
import { Marquee } from './Marquee'

describe('kit de motion', () => {
  it('SplitText preserva o texto legível (com espaços) e destaques', () => {
    render(<SplitText as="h2" parts={[['Muito além da '], ['sala de aula.', 'text-brand']]} />)
    const h2 = screen.getByRole('heading', { level: 2 })
    expect(h2.textContent?.replace(/\s+/g, ' ').trim()).toBe('Muito além da sala de aula.')
    expect(h2.querySelector('.text-brand')?.textContent).toContain('sala')
  })

  it('Counter expõe o valor final para leitores de tela', () => {
    render(<Counter to={25} suffix=" anos" />)
    expect(screen.getByLabelText('25 anos')).toBeInTheDocument()
  })

  it('Marquee duplica a faixa para o loop e esconde a cópia', () => {
    const { container } = render(<Marquee items={['Infantil', 'Médio']} />)
    const tracks = container.querySelectorAll('[data-marquee-track]')
    expect(tracks).toHaveLength(2)
    expect(tracks[1].getAttribute('aria-hidden')).toBe('true')
  })
})
