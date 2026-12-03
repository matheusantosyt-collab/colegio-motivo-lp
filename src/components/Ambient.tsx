import { motion, useScroll, useTransform } from 'motion/react'

/**
 * Fundo vivo do site inteiro (fica fixo atrás das seções claras):
 * manchas de cor da marca que derivam devagar, malha de pontos com paralaxe
 * na rolagem e grão. As seções escuras continuam opacas por cima.
 */
export function Ambient() {
  const { scrollYProgress } = useScroll()
  const dotsY = useTransform(scrollYProgress, [0, 1], ['0%', '-25%'])
  // as manchas sobem mais devagar que a página: profundidade
  const blobsY = useTransform(scrollYProgress, [0, 1], ['0%', '-12%'])
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <motion.div className="absolute inset-0" style={{ y: blobsY }}>
        <span className="ambient-blob ambient-a" />
        <span className="ambient-blob ambient-b" />
        <span className="ambient-blob ambient-c" />
        <span className="ambient-blob ambient-d" />
      </motion.div>
      <motion.div className="ambient-dots absolute inset-x-0 top-0 h-[140%]" style={{ y: dotsY }} />
      <div className="grain absolute inset-0" />
    </div>
  )
}
