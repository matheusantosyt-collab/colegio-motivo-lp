import { fireEvent, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { WarpCarousel } from './WarpCarousel'
import { FanGallery } from './FanGallery'
import { OrbitGallery } from './OrbitGallery'

const items = ['A', 'B', 'C', 'D', 'E'].map((t) => ({ id: t, label: t }))

describe('WarpCarousel', () => {
  const setup = () =>
    render(
      <WarpCarousel items={items} label="Etapas" renderItem={(it, active) => <p>{`${it.label}${active ? '*' : ''}`}</p>} />,
    )

  it('começa no primeiro item, marcado como atual', () => {
    setup()
    expect(screen.getByText('A*')).toBeInTheDocument()
    expect(screen.getAllByRole('group')[0].getAttribute('aria-current')).toBe('true')
  })

  it('avança e volta com as setas e com o teclado', async () => {
    const user = userEvent.setup()
    setup()
    await user.click(screen.getByRole('button', { name: 'Próxima' }))
    expect(screen.getByText('B*')).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'Anterior' }))
    expect(screen.getByText('A*')).toBeInTheDocument()
    fireEvent.keyDown(screen.getByRole('region', { name: 'Etapas' }), { key: 'ArrowRight' })
    fireEvent.keyDown(screen.getByRole('region', { name: 'Etapas' }), { key: 'ArrowRight' })
    expect(screen.getByText('C*')).toBeInTheDocument()
  })

  it('não passa do último item', async () => {
    const user = userEvent.setup()
    setup()
    for (let i = 0; i < 8; i++) await user.click(screen.getByRole('button', { name: 'Próxima' }))
    expect(screen.getByText('E*')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Próxima' })).toBeDisabled()
  })

  it('clicar num card lateral o traz para o centro', async () => {
    const user = userEvent.setup()
    setup()
    await user.click(screen.getByText('C'))
    expect(screen.getByText('C*')).toBeInTheDocument()
  })
})

describe('FanGallery', () => {
  it('mostra todas as fotos com legenda acessível', () => {
    render(<FanGallery items={[{ src: 'a.webp', legenda: 'Balé' }, { src: 'b.webp', legenda: 'Futsal' }, { src: 'c.webp', legenda: 'Xadrez' }]} />)
    expect(screen.getByAltText('Balé')).toBeInTheDocument()
    expect(screen.getAllByRole('img')).toHaveLength(3)
  })
})

describe('OrbitGallery', () => {
  it('distribui as fotos em volta do anel e é decorativo', () => {
    const { container } = render(<OrbitGallery images={['a.webp', 'b.webp', 'c.webp', 'd.webp']} />)
    const root = container.firstElementChild as HTMLElement
    expect(root.getAttribute('aria-hidden')).toBe('true')
    const faces = container.querySelectorAll('[data-orbit-face]')
    expect(faces).toHaveLength(4)
    expect((faces[1] as HTMLElement).style.transform).toContain('rotateY(90deg)')
  })
})
