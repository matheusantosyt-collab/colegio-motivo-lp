import { MotionConfig } from 'motion/react'
import { EnrollProvider } from './components/EnrollContext'
import { EnrollModal } from './components/EnrollModal'
import { Nav } from './components/Nav'
import { ScrollProgress } from './components/ScrollProgress'
import { FloatingPhone } from './components/FloatingPhone'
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

// ?motion=full mostra todas as animações mesmo com "reduzir movimento" ligado no sistema
const forceMotion = typeof location !== 'undefined' && new URLSearchParams(location.search).get('motion') === 'full'
if (forceMotion) document.documentElement.classList.add('force-motion')

export function App() {
  return (
    <MotionConfig reducedMotion={forceMotion ? 'never' : 'user'}>
    <EnrollProvider>
      <ScrollProgress />
      <Nav />
      <main>
        <Hero />
        <Facts />
        <Proposta />
        <Etapas />
        <Programas />
        <Unidades />
        <Resultados />
        <Galeria />
        <CtaFinal />
      </main>
      <Footer />
      <FloatingPhone />
      <EnrollModal />
    </EnrollProvider>
    </MotionConfig>
  )
}
