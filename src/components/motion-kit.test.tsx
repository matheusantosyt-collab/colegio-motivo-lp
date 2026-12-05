import { render, screen } from '@testing-library/react'
import { Counter } from './Counter'

describe('Counter', () => {
  it('expõe o valor final para leitores de tela', () => {
    render(<Counter to={25} suffix=" anos" />)
    expect(screen.getByLabelText('25 anos')).toBeInTheDocument()
  })
})
