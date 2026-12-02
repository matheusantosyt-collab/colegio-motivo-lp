import { render } from '@testing-library/react'
import { Blend } from './Blend'

describe('Blend', () => {
  it('faz um degradê vertical em oklab entre as duas cores e só aparece no tema claro (classe .blend)', () => {
    const { container } = render(<Blend from="var(--color-cream)" to="var(--color-ink)" />)
    const el = container.firstElementChild as HTMLElement
    expect(el.getAttribute('aria-hidden')).toBe('true')
    expect(el.classList.contains('blend')).toBe(true)
    expect(el.style.background).toContain('in oklab')
    expect(el.style.background).toContain('var(--color-cream)')
    expect(el.style.background).toContain('var(--color-ink)')
  })
})
