import { fireEvent, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { FanGallery } from './FanGallery'
import { ElasticGallery } from './ElasticGallery'
import { PerspectiveGallery } from './PerspectiveGallery'
import { wheelPose } from './WorksWheel'
import { SkewedCarousel } from './SkewedCarousel'

const pilares = ['Acolhimento', 'Proposta', 'Protagonismo', 'Ética'].map((t) => ({
  title: t,
  text: `Texto de ${t}`,
  image: `${t}.webp`,
}))

describe('FanGallery', () => {
  it('mostra todas as fotos com legenda acessível', () => {
    render(<FanGallery items={[{ src: 'a.webp', legenda: 'Balé' }, { src: 'b.webp', legenda: 'Futsal' }, { src: 'c.webp', legenda: 'Xadrez' }]} />)
    expect(screen.getByAltText('Balé')).toBeInTheDocument()
    expect(screen.getAllByRole('img')).toHaveLength(3)
  })
})

describe('ElasticGallery', () => {
  it('abre o primeiro painel e troca ao clicar em outro', async () => {
    const user = userEvent.setup()
    render(<ElasticGallery items={pilares} />)
    const tabs = screen.getAllByRole('button')
    expect(tabs[0].getAttribute('aria-expanded')).toBe('true')
    expect(screen.getByText('Texto de Acolhimento')).toBeInTheDocument()
    await user.click(tabs[2])
    expect(tabs[2].getAttribute('aria-expanded')).toBe('true')
    expect(tabs[0].getAttribute('aria-expanded')).toBe('false')
    expect(screen.getByText('Texto de Protagonismo')).toBeInTheDocument()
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

describe('wheelPose (works wheel)', () => {
  it('fechado: cards em anel 2D ao redor do título', () => {
    const p = wheelPose({ i: 0, n: 4, open: 0, turn: 0, ringR: 100, drumR: 200 })
    expect(p.x).toBeCloseTo(0)
    expect(p.y).toBeCloseTo(-100) // primeiro card no topo do anel
    expect(p.rotateY).toBeCloseTo(0)
  })

  it('aberto: o card da vez fica de frente, no centro', () => {
    const p = wheelPose({ i: 2, n: 4, open: 1, turn: 2, ringR: 100, drumR: 200 })
    expect(p.x).toBeCloseTo(0)
    expect(p.y).toBeCloseTo(0)
    expect(p.rotateY).toBeCloseTo(0)
    expect(p.z).toBeCloseTo(0)
  })

  it('aberto: o vizinho gira para o lado e recua', () => {
    const p = wheelPose({ i: 1, n: 4, open: 1, turn: 0, ringR: 100, drumR: 200 })
    expect(p.rotateY).toBeCloseTo(90)
    expect(p.x).toBeCloseTo(200)
    expect(p.z).toBeLessThan(0)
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
