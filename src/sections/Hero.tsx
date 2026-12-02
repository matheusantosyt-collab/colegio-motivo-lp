import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { ArrowRight, FileText } from 'lucide-react'
import { EnrollButton } from '../components/EnrollContext'
import { content } from '../content'

export function Hero() {
  const reduce = useReducedMotion()
  const { scrollY } = useScroll()
  const kidsY = useTransform(scrollY, [0, 800], [0, reduce ? 0 : 90])
  const bgScale = useTransform(scrollY, [0, 800], [1, reduce ? 1 : 1.12])

  return (
    <section id="topo" className="grain relative isolate flex min-h-dvh flex-col overflow-hidden bg-ink text-white">
      <motion.picture className="absolute inset-0 -z-20 block" style={{ scale: bgScale }}>
        <source media="(max-width: 767px)" srcSet="/assets/campanha-2027/hero-mobile-c253aab.webp" />
        <img
          src="/assets/campanha-2027/bg-desktop-dc93611.jpg"
          alt=""
          className="size-full object-cover"
          fetchPriority="high"
        />
      </motion.picture>
      {/* legibilidade do texto à esquerda / embaixo */}
      <div
        className="absolute inset-0 -z-10"
        style={{
          background:
            'linear-gradient(100deg in oklch, oklch(0.21 0.07 272 / 0.92) 0%, oklch(0.21 0.07 272 / 0.65) 42%, oklch(0.21 0.07 272 / 0) 75%), linear-gradient(0deg in oklch, oklch(0.21 0.07 272 / 0.7), transparent 40%)',
        }}
      />

      <div className="mx-auto grid w-full max-w-6xl flex-1 items-center gap-6 px-5 pt-28 pb-10 md:grid-cols-[1.1fr_1fr] md:pt-24 md:pb-0">
        <div className="relative z-10 max-w-xl">
          <motion.p
            initial={reduce ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="eyebrow hairline-light rounded-full bg-white/10 px-3.5 py-1.5 text-white backdrop-blur-md"
          >
            <span className="size-1.5 rounded-full bg-brand" /> 25 anos · Excelência que dá resultado
          </motion.p>

          <motion.h1
            initial={reduce ? false : { opacity: 0, y: 24, filter: 'blur(8px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 text-[clamp(2.6rem,6.4vw,4.6rem)] leading-[1.02] text-white"
          >
            Inscrições 2027 <span className="block text-brand">Programa de Bolsas</span>
          </motion.h1>

          <motion.div
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25 }}
          >
            <p className="mt-5 max-w-md border-l-[3px] border-brand pl-4 text-lg text-white/85">
              Da Educação Infantil ao Ensino Médio, em Recife, Caruaru e Petrolina. Garanta a vaga do seu filho para 2027
              com o Programa de Bolsas.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <EnrollButton className="btn-brand">
                Quero me inscrever <ArrowRight className="size-4" strokeWidth={2.5} />
              </EnrollButton>
              <a href={content.edital} target="_blank" rel="noopener noreferrer" className="btn-ghost-light">
                <FileText className="size-4" strokeWidth={2.25} /> Ver edital
              </a>
            </div>
          </motion.div>
        </div>

        <motion.div
          style={{ y: kidsY }}
          initial={reduce ? false : { opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="relative -mb-px self-end justify-self-center md:justify-self-end"
        >
          <img
            src="/assets/campanha-2027/alunos-motivo-a827357.png"
            alt="Dois estudantes do Colégio Motivo sorrindo, de uniforme"
            width={862}
            height={744}
            className="w-[min(92vw,560px)] drop-shadow-[0_30px_40px_oklch(0.21_0.07_272/0.45)]"
          />
        </motion.div>
      </div>
    </section>
  )
}
