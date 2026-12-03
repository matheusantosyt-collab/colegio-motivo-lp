import { useEffect } from 'react'
import { MotionConfig } from 'motion/react'
import { pauseOffscreen } from './components/pauseOffscreen'
import { EnrollProvider } from './components/EnrollContext'
import { EnrollModal } from './components/EnrollModal'
import { Nav } from './components/Nav'
import { ScrollProgress } from './components/ScrollProgress'
import { FloatingPhone } from './components/FloatingPhone'
import { LoaderProvider, useReady } from './components/Loader'
import { Hero } from './sections/Hero'
import { Facts } from './sections/Facts'
import { Blend } from './components/Blend'
import { Ambient } from './components/Ambient'
import { Proposta } from './sections/Proposta'
import { Etapas } from './sections/Etapas'
import { Programas } from './sections/Programas'
import { Unidades } from './sections/Unidades'
import { Resultados } from './sections/Resultados'
import { Galeria } from './sections/Galeria'
import { CtaFinal } from './sections/CtaFinal'
import { Footer } from './sections/Footer'

// transições do tema claro: entre o fundo vivo (transparente) e as seções escuras
const c = {
  clear: 'transparent',
  ink: 'var(--color-ink)',
  navyDeep: 'var(--color-navy-deep)',
}

function Page() {
  const ready = useReady()
  // loops CSS só rodam quando visíveis (reaplica quando o hero monta)
  useEffect(() => pauseOffscreen(document), [ready])
  return (
    <>
      <ScrollProgress />
      <Nav />
      <Ambient />
      <main className="text-fg">
        <Hero />
        <Facts />
        <Proposta />
        <Etapas />
        <Blend from={c.clear} to={c.ink} />
        <Programas />
        <Blend from={c.ink} to={c.clear} />
        <Unidades />
        <Blend from={c.clear} to={c.navyDeep} />
        <Resultados />
        <Blend from={c.ink} to={c.clear} />
        <Galeria />
        <CtaFinal />
        <Blend from={c.clear} to={c.ink} />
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
