import { useEffect } from 'react'
import { MotionConfig } from 'motion/react'
import { pauseOffscreen } from './components/pauseOffscreen'
import { EnrollProvider } from './components/EnrollContext'
import { EnrollModal } from './components/EnrollModal'
import { Nav } from './components/Nav'
import { ScrollProgress } from './components/ScrollProgress'
import { FloatingPhone } from './components/FloatingPhone'
import { Blend } from './components/Blend'
import { LoaderProvider, useReady } from './components/Loader'
import { Hero } from './sections/Hero'
import { Facts } from './sections/Facts'
import { Proposta } from './sections/Proposta'
import { Etapas } from './sections/Etapas'
import { Programas } from './sections/Programas'
import { Unidades } from './sections/Unidades'
import { Resultados } from './sections/Resultados'
import { Galeria } from './sections/Galeria'
import { CtaFinal } from './sections/CtaFinal'
import { Footer } from './sections/Footer'

// cores das bordas de cada seção (topo/base), para os degradês de transição
const c = {
  cream: 'var(--color-cream)',
  ink: 'var(--color-ink)',
  white: 'white',
  sand: 'var(--color-sand)',
  skyTop: 'var(--color-sky-top)',
  skyBottom: 'var(--color-sky-bottom)',
  orangeTop: 'var(--color-orange-top)',
  orangeBottom: 'var(--color-orange-bottom)',
}

function Page() {
  const ready = useReady()
  // loops CSS só rodam quando visíveis (reaplica quando o hero monta)
  useEffect(() => pauseOffscreen(document), [ready])
  return (
    <>
      <ScrollProgress />
      <Nav />
      <main>
        <Hero />
        <Facts />
        <Proposta />
        <Blend from={c.cream} to={c.skyTop} />
        <Etapas />
        <Blend from={c.skyBottom} to={c.ink} />
        <Programas />
        <Blend from={c.ink} to={c.cream} />
        <Unidades />
        <Blend from={c.cream} to={c.orangeTop} />
        <Resultados />
        <Blend from={c.orangeBottom} to={c.white} />
        <Galeria />
        <Blend from={c.white} to={c.sand} className="h-16 md:h-24" />
        <CtaFinal />
        <Blend from={c.sand} to={c.ink} />
      </main>
      <Footer />
      <FloatingPhone />
      <EnrollModal />
    </>
  )
}

export function App() {
  return (
    <MotionConfig reducedMotion="never">
      <EnrollProvider>
        <LoaderProvider
          assets={[
            window.matchMedia?.('(max-width: 767px)').matches
              ? 'assets/campanha-2027/hero-mobile-c253aab.webp'
              : 'assets/campanha-2027/bg-desktop.webp',
            'assets/campanha-2027/alunos-motivo-a827357.png',
            'assets/marca/logo-motivo-colored-c2ad32d.png',
          ]}
        >
          <Page />
        </LoaderProvider>
      </EnrollProvider>
    </MotionConfig>
  )
}
