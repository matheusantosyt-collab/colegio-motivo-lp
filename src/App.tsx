import { EnrollProvider } from './components/EnrollContext'
import { EnrollModal } from './components/EnrollModal'
import { Nav } from './components/Nav'
import { FloatingPhone } from './components/FloatingPhone'
import { Hero } from './sections/Hero'
import { Facts } from './sections/Facts'
import { Proposta } from './sections/Proposta'
import { Etapas } from './sections/Etapas'
import { Programas } from './sections/Programas'

export function App() {
  return (
    <EnrollProvider>
      <Nav />
      <main>
        <Hero />
        <Facts />
        <Proposta />
        <Etapas />
        <Programas />
      </main>
      <FloatingPhone />
      <EnrollModal />
    </EnrollProvider>
  )
}
