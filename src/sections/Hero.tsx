import { motion, useInView, useMotionTemplate, useReducedMotionConfig, useScroll, useSpring, useTransform } from 'motion/react'
import { ArrowRight, Award, FileText, MapPin, Sparkles } from 'lucide-react'
import { useRef } from 'react'
import { EnrollButton } from '../components/EnrollContext'
import { Magnetic } from '../components/Magnetic'
import { RotatingWord } from '../components/RotatingWord'
import { SplitText } from '../components/SplitText'
import { content } from '../content'

const ease = [0.22, 1, 0.36, 1] as const

function Chip({ children, className, delay }: { children: React.ReactNode; className: string; delay: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.8, delay, ease }}
      className={`absolute z-20 ${className}`}
    >
      <div
        className="float-y hairline-light flex items-center gap-2.5 rounded-2xl bg-white/12 px-3.5 py-2.5 text-left text-white shadow-xl shadow-ink/30 backdrop-blur-xl"
        style={{ animationDelay: `${delay}s` }}
      >
        {children}
      </div>
    </motion.div>
  )
}

export function Hero() {
  const reduce = useReducedMotionConfig()
  const ref = useRef<HTMLElement>(null)
  const heroVisible = useInView(ref)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const bgScale = useTransform(scrollYProgress, [0, 1], [1, reduce ? 1 : 1.18])
  const kidsY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 140])
  const textY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -80])
  const textOpacity = useTransform(scrollYProgress, [0, 0.7], [1, reduce ? 1 : 0])

  // brilho laranja que segue o cursor
  const mx = useSpring(70, { stiffness: 60, damping: 20 })
  const my = useSpring(40, { stiffness: 60, damping: 20 })
  const glow = useMotionTemplate`radial-gradient(520px circle at ${mx}% ${my}%, oklch(0.72 0.17 50 / 0.38), transparent 60%)`

  return (
    <section
      ref={ref}
      id="topo"
      onPointerMove={(e) => {
        if (reduce || e.pointerType !== 'mouse') return
        const r = e.currentTarget.getBoundingClientRect()
        mx.set(((e.clientX - r.left) / r.width) * 100)
        my.set(((e.clientY - r.top) / r.height) * 100)
      }}
      className="grain relative isolate flex min-h-dvh flex-col overflow-hidden bg-ink text-white"
    >
      <motion.picture className="absolute inset-0 -z-30 block" style={{ scale: bgScale }}>
        <source media="(max-width: 767px)" srcSet="assets/campanha-2027/hero-mobile-c253aab.webp" />
        <img src="assets/campanha-2027/bg-desktop.webp" alt="" className="size-full object-cover" fetchPriority="high" />
      </motion.picture>
      <div
        className="absolute inset-0 -z-20"
        style={{
          background:
            'linear-gradient(100deg in oklch, oklch(0.21 0.07 272 / 0.92) 0%, oklch(0.21 0.07 272 / 0.62) 42%, oklch(0.21 0.07 272 / 0) 75%), linear-gradient(0deg in oklch, oklch(0.21 0.07 272 / 0.75), transparent 40%)',
        }}
      />
      <motion.div className="absolute inset-0 -z-10 mix-blend-screen" style={{ background: glow }} aria-hidden="true" />

      <div className="mx-auto grid w-full max-w-6xl flex-1 items-center gap-6 px-5 pt-28 pb-10 md:grid-cols-[1.1fr_1fr] md:pt-24 md:pb-0">
        <motion.div className="relative z-10 max-w-xl" style={{ y: textY, opacity: textOpacity }}>
          <motion.p
            initial={{ opacity: 0, y: 12, filter: 'blur(6px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ duration: 0.6, ease }}
            className="eyebrow hairline-light rounded-full bg-white/10 py-1.5 pr-3.5 pl-2 text-white backdrop-blur-md"
          >
            <span className="grid size-5 place-items-center rounded-full bg-brand-strong">
              <Sparkles className="size-3" strokeWidth={2.5} />
            </span>
            25 anos ·<RotatingWord words={['Educação Infantil', 'Anos Iniciais', 'Anos Finais', 'Ensino Médio', 'Pré-ITA/IME']} className="text-brand" />
          </motion.p>

          <SplitText
            as="h1"
            onMount
            delay={0.15}
            stagger={0.08}
            className="mt-6 text-[clamp(2.6rem,6.4vw,4.8rem)] leading-[1.02] text-white"
            parts={[['Inscrições 2027 '], ['Programa de Bolsas', 'block text-brand']]}
          />
          {/* traço desenhado à mão sob o título */}
          <svg viewBox="0 0 320 18" className="mt-1 h-4 w-[min(70%,320px)] text-brand" aria-hidden="true">
            <motion.path
              d="M4 12 C 60 2, 120 2, 170 9 S 270 16, 316 5"
              fill="none"
              stroke="currentColor"
              strokeWidth="4"
              strokeLinecap="round"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 1.1, delay: 0.9, ease: 'easeInOut' }}
            />
          </svg>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.75, ease }}
          >
            <p className="mt-5 max-w-md border-l-[3px] border-brand pl-4 text-lg text-white/85">
              Da Educação Infantil ao Ensino Médio, em Recife, Caruaru e Petrolina. Garanta a vaga do seu filho para 2027
              com o Programa de Bolsas.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Magnetic>
                <EnrollButton className="btn-brand shine group">
                  Quero me inscrever
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" strokeWidth={2.5} />
                </EnrollButton>
              </Magnetic>
              <Magnetic strength={0.2}>
                <a href={content.edital} target="_blank" rel="noopener noreferrer" className="btn-ghost-light">
                  <FileText className="size-4" strokeWidth={2.25} /> Ver edital
                </a>
              </Magnetic>
            </div>
          </motion.div>
        </motion.div>

        <motion.div style={{ y: kidsY }} className="relative -mb-px self-end justify-self-center md:justify-self-end">
          {/* halo atrás dos alunos */}
          <motion.div
            aria-hidden="true"
            initial={{ scale: 0.6, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1.4, delay: 0.3, ease }}
            className="absolute inset-x-[8%] top-[12%] bottom-0 -z-10 rounded-t-full"
            style={{ background: 'radial-gradient(closest-side in oklch, oklch(0.72 0.17 50 / 0.55), transparent)' }}
          />
          <motion.img
            initial={{ opacity: 0, y: 60, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 1.1, delay: 0.35, ease }}
            src="assets/campanha-2027/alunos-motivo-a827357.png"
            alt="Dois estudantes do Colégio Motivo sorrindo, de uniforme"
            width={862}
            height={744}
            className="w-[min(92vw,560px)] drop-shadow-[0_30px_40px_oklch(0.21_0.07_272/0.45)]"
          />

          <Chip className="top-[18%] -left-2 hidden sm:block md:-left-10" delay={1.1}>
            <span className="grid size-8 place-items-center rounded-xl bg-brand-strong">
              <Award className="size-4" strokeWidth={2.25} />
            </span>
            <span className="text-xs leading-tight">
              <b className="block text-sm">Programa de Bolsas</b>Edital 2027 aberto
            </span>
          </Chip>
          <Chip className="top-[44%] -right-1 md:-right-6" delay={1.35}>
            <span className="grid size-8 place-items-center rounded-xl bg-sky/90 text-ink">
              <MapPin className="size-4" strokeWidth={2.25} />
            </span>
            <span className="text-xs leading-tight">
              <b className="block text-sm">4 unidades</b>em 3 cidades
            </span>
          </Chip>
        </motion.div>
      </div>

      {/* indicador de rolagem */}
      <motion.a
        href="#etapas"
        aria-label="Rolar para as etapas"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8 }}
        className="absolute bottom-16 left-1/2 hidden -translate-x-1/2 md:block"
      >
        <span className="flex h-10 w-6 justify-center rounded-full border-2 border-white/50 pt-2">
          <motion.span
            className="size-1.5 rounded-full bg-white"
            animate={heroVisible ? { y: [0, 12, 0], opacity: [1, 0.2, 1] } : { y: 0, opacity: 1 }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          />
        </span>
      </motion.a>
    </section>
  )
}
