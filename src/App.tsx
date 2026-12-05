import { MotionConfig } from 'motion/react'
import { EnrollProvider } from './components/EnrollContext'
import { EnrollModal } from './components/EnrollModal'
import { LoaderProvider } from './components/Loader'
import { Tela } from './tela/Tela'

export function App() {
  return (
    <MotionConfig reducedMotion="never">
      <EnrollProvider>
        <LoaderProvider
          assets={[
            'assets/campanha-2027/alunos-motivo-a827357.png',
            'assets/marca/logo-motivo-colored-c2ad32d.png',
          ]}
        >
          <Tela />
          <EnrollModal />
        </LoaderProvider>
      </EnrollProvider>
    </MotionConfig>
  )
}
