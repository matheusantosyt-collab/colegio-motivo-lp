import { fireEvent, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { WarpCarousel, warpOffset } from './WarpCarousel'
import { PhotoStory, storyIndex } from './PhotoStory'
import { PerspectiveGallery } from './PerspectiveGallery'
import { SkewedCarousel } from './SkewedCarousel'

const pilares = ['Acolhimento', 'Proposta', 'Protagonismo', 'Ética'].map((t) => ({
  title: t,
  text: `Texto de ${t}`,
  image: `${t}.webp`,
}))

describe('WarpCarousel', () => {
  it('mostra todas as fotos e troca a legenda pelas setas (em anel)', async () => {
    const user = userEvent.setup()
    render(<WarpCarousel label="Vida" items={[{ src: 'a.webp', legenda: 'Balé' }, { src: 'b.webp', legenda: 'Futsal' }, { src: 'c.webp', legenda: 'Xadrez' }]} />)
    expect(screen.getAllByRole('img')).toHaveLength(3)
    const legenda = () => screen.getByText((_, el) => el?.getAttribute('aria-live') === 'polite').textContent
    expect(legenda()).toBe('Balé')
    await user.click(screen.getByRole('button', { name: 'Foto anterior' }))
    expect(legenda()).toBe('Xadrez') // dá a volta
  })

  it('warpOffset: distância circular mais curta', () => {
    expect(warpOffset(0, 0, 6)).toBe(0)
    expect(warpOffset(1, 0, 6)).toBe(1)
    expect(warpOffset(5, 0, 6)).toBe(-1)
    expect(warpOffset(0, 5, 6)).toBe(1)
  })
})

describe('PhotoStory', () => {

  it('storyIndex: divide a rolagem em trechos iguais, um por foto', () => {
    expect(storyIndex(0, 4)).toBe(0)
    expect(storyIndex(0.26, 4)).toBe(1)
    expect(storyIndex(0.74, 4)).toBe(2)
    expect(storyIndex(1, 4)).toBe(3)
  })

  it('mostra a ficha da primeira foto e troca pelos segmentos', async () => {
    window.scrollTo = vi.fn() as unknown as typeof window.scrollTo
    const user = userEvent.setup()
    render(<PhotoStory items={pilares} header={<h2>Pilares</h2>} />)
    expect(screen.getByRole('heading', { name: 'Acolhimento', level: 3 })).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: /03 — Protagonismo/ }))
    expect(await screen.findByText('Texto de Protagonismo')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Foto anterior' })).not.toBeDisabled()
  })
})

describe('PerspectiveGallery', () => {
  const items = ['Infantil', 'Iniciais', 'Finais'].map((n) => ({ id: n, title: n, image: `${n}.webp` }))
  const setup = () =>
    render(<PerspectiveGallery label="Etapas" items={items} renderDetail={(it) => <p>detalhe {it.title}</p>} />)

  it('mostra o detalhe do card em foco e muda com setas e teclado', async () => {
    const user = userEvent.setup()
    setup()
    expect(screen.getByText('detalhe Infantil')).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'Próxima' }))
    expect(screen.getByText('detalhe Iniciais')).toBeInTheDocument()
    fireEvent.keyDown(screen.getByRole('region', { name: 'Etapas' }), { key: 'ArrowRight' })
    expect(await screen.findByText('detalhe Finais')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Próxima' })).toBeDisabled()
  })

  it('clicar num card coloca ele em foco', async () => {
    const user = userEvent.setup()
    setup()
    await user.click(screen.getByRole('button', { name: /Finais/ }))
    expect(screen.getByText('detalhe Finais')).toBeInTheDocument()
  })
})

describe('SkewedCarousel', () => {
  it('lista os cards e navega pelas setas', async () => {
    const user = userEvent.setup()
    render(
      <SkewedCarousel
        label="Unidades"
        items={['Boa Viagem', 'Caruaru', 'Casa Forte'].map((n) => ({ id: n, image: `${n}.webp` }))}
        renderContent={(it) => <h3>{it.id}</h3>}
      />,
    )
    expect(screen.getAllByRole('heading', { level: 3 })).toHaveLength(3)
    expect(screen.getByRole('button', { name: 'Anterior' })).toBeDisabled()
    await user.click(screen.getByRole('button', { name: 'Próxima' }))
    expect(screen.getByRole('button', { name: 'Anterior' })).not.toBeDisabled()
  })
})
