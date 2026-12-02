import { pauseOffscreen, LOOP_SELECTOR } from './pauseOffscreen'

type Entry = { target: Element; isIntersecting: boolean }

describe('pauseOffscreen', () => {
  let callback: (entries: Entry[]) => void
  const observed: Element[] = []
  const original = globalThis.IntersectionObserver

  beforeEach(() => {
    observed.length = 0
    ;(globalThis as unknown as { IntersectionObserver: unknown }).IntersectionObserver = class {
      constructor(cb: (e: Entry[]) => void) {
        callback = cb
      }
      observe(el: Element) {
        observed.push(el)
      }
      disconnect() {}
      unobserve() {}
    }
  })
  afterEach(() => {
    ;(globalThis as unknown as { IntersectionObserver: unknown }).IntersectionObserver = original
    document.body.innerHTML = ''
  })

  it('observa todas as animações em loop', () => {
    document.body.innerHTML = '<div class="marquee"></div><svg class="orbit-spin"></svg><p class="float-y"></p><b class="nada"></b>'
    pauseOffscreen(document)
    expect(observed).toHaveLength(3)
    expect(LOOP_SELECTOR).toContain('.marquee')
  })

  it('começa pausado e só anima quando entra na tela', () => {
    document.body.innerHTML = '<div class="marquee"></div>'
    pauseOffscreen(document)
    const el = document.querySelector('.marquee')!
    expect(el.classList.contains('offscreen')).toBe(true)
    callback([{ target: el, isIntersecting: true }])
    expect(el.classList.contains('offscreen')).toBe(false)
    callback([{ target: el, isIntersecting: false }])
    expect(el.classList.contains('offscreen')).toBe(true)
  })
})
