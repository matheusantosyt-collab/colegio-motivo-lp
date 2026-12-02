import { act, render } from '@testing-library/react'
import { Footer } from './Footer'

// Simula o navegador: só elementos não-recortados "entram na tela".
// As letras começam escondidas dentro de uma máscara (overflow-hidden), então
// o gatilho precisa estar no bloco da palavra — não em cada letra.
type Obs = { cb: IntersectionObserverCallback; els: Element[] }
const observers: Obs[] = []

;(globalThis as unknown as { IntersectionObserver: unknown }).IntersectionObserver = class {
  o: Obs
  constructor(cb: IntersectionObserverCallback) {
    this.o = { cb, els: [] }
    observers.push(this.o)
  }
  observe(el: Element) {
    this.o.els.push(el)
  }
  unobserve() {}
  disconnect() {}
  takeRecords() {
    return []
  }
}

describe('Footer — MOTIVO monumental', () => {
  it('observa o bloco da palavra (não as letras mascaradas) e, ao entrar na tela, as letras sobem', async () => {
    const { container } = render(<Footer />)
    const word = container.querySelector('[data-wordmark]')!
    expect(word.textContent).toBe('MOTIVO')

    const watched = observers.flatMap((o) => o.els)
    expect(watched).toContain(word)
    word.querySelectorAll('span span').forEach((letter) => expect(watched).not.toContain(letter))

    const obs = observers.find((o) => o.els.includes(word))!
    await act(async () => {
      obs.cb([{ target: word, isIntersecting: true, intersectionRatio: 1 } as unknown as IntersectionObserverEntry], {} as IntersectionObserver)
      await new Promise((r) => setTimeout(r, 120)) // próximo quadro
    })
    const first = word.querySelector('span span') as HTMLElement
    expect(first.style.transform === 'none' || first.style.transform.includes('translateY(0')).toBe(true)
  })
})
