import { MotionConfig } from 'motion/react'
import { EnrollProvider } from './components/EnrollContext'
import { EnrollModal } from './components/EnrollModal'
import { Nav } from './components/Nav'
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

export function App() {
  return (
    <MotionConfig reducedMotion="user">
    <EnrollProvider>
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
