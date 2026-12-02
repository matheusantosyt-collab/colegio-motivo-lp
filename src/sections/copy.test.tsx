import { render } from '@testing-library/react'
import { Resultados } from './Resultados'
import { Proposta } from './Proposta'
import { Hero } from './Hero'
import { EnrollProvider } from '../components/EnrollContext'

// Afirmações sem fonte no colegio.json não podem aparecer na página.
describe('textos sustentados pelo material', () => {
  it('Resultados não afirma aprovações nem simulados ao longo do Médio', () => {
    const { container } = render(<Resultados />)
    expect(container.textContent).not.toMatch(/aprova/i)
    expect(container.textContent).not.toMatch(/ao longo do Ensino Médio/i)
  })

  it('Proposta não cita fatos ausentes do material', () => {
    const { container } = render(<Proposta />)
    expect(container.textContent).not.toMatch(/conhecido pelo nome/i)
    expect(container.textContent).not.toMatch(/grêmio/i)
  })

  it('título do hero anuncia Inscrições 2027 e Programa de Bolsas', () => {
    const { getByRole } = render(
      <EnrollProvider>
        <Hero />
      </EnrollProvider>,
    )
    const h1 = getByRole('heading', { level: 1 })
    expect(h1.textContent).toMatch(/Inscrições 2027/)
    expect(h1.textContent).toMatch(/Programa de Bolsas/)
  })
})
