import { motion, useInView, useMotionTemplate, useScroll, useSpring, useTransform } from 'motion/react'
import { ArrowRight, FileText } from 'lucide-react'
import { useRef } from 'react'
import { EnrollButton } from '../components/EnrollContext'
import { Magnetic } from '../components/Magnetic'
import { useReady } from '../components/Loader'
import { content } from '../content'

const ease = [0.22, 1, 0.36, 1] as const
const WORD = 'MOTIVO'

/** Ramo de louro simples (SVG) para o selo. */
function Laurel({ flip }: { flip?: boolean }) {
  return (
    <svg viewBox="0 0 24 56" className={`h-12 w-5 text-white/80 ${flip ? '-scale-x-100' : ''}`} aria-hidden="true">
      <path d="M20 54 C 8 44, 4 28, 10 4" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
      {[10, 18, 26, 34, 42].map((y, i) => (
        <ellipse key={y} cx={i % 2 ? 6 : 14} cy={y} rx="2.6" ry="5.5" fill="currentColor" transform={`rotate(${i % 2 ? -35 : 35} ${i % 2 ? 6 : 14} ${y})`} />
      ))}
    </svg>
  )
}

export function Hero() {
  const ready = useReady()
  const ref = useRef<HTMLElement>(null)
  const visible = useInView(ref)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })

  // ao rolar, o quadro do hero encolhe e vira um cartão arredondado
  const inset = useTransform(scrollYProgress, [0, 0.6], [0, 18])
  const radius = useTransform(scrollYProgress, [0, 0.6], [0, 40])
  const clip = useMotionTemplate`inset(${inset}px ${inset}px ${inset}px ${inset}px round ${radius}px)`
  const wordY = useTransform(scrollYProgress, [0, 1], [0, -160])
  const kidsY = useTransform(scrollYProgress, [0, 1], [0, 90])
  const kidsScale = useTransform(scrollYProgress, [0, 1], [1, 0.92])
  const copyOpacity = useTransform(scrollYProgress, [0, 0.45], [1, 0])

  // luz que segue o cursor
  const mx = useSpring(50, { stiffness: 50, damping: 20 })
  const my = useSpring(30, { stiffness: 50, damping: 20 })
  const glow = useMotionTemplate`radial-gradient(640px circle at ${mx}% ${my}%, oklch(0.72 0.17 50 / 0.30), transparent 60%)`

  return (
    <section
      ref={ref}
      id="topo"
      className="relative h-[115dvh] bg-cream"
      onPointerMove={(e) => {
        if (e.pointerType !== 'mouse') return
        const r = e.currentTarget.getBoundingClientRect()
        mx.set(((e.clientX - r.left) / r.width) * 100)
        my.set(((e.clientY - r.top) / r.height) * 100)
      }}
    >
      <motion.div style={{ clipPath: clip }} className="grain sticky top-0 isolate h-dvh overflow-hidden bg-ink text-white">
        {/* fundo: arte da campanha, escurecida */}
        <picture className="absolute inset-0 -z-30 block">
          <source media="(max-width: 767px)" srcSet="assets/campanha-2027/hero-mobile-c253aab.webp" />
          <img src="assets/campanha-2027/bg-desktop.webp" alt="" className="size-full object-cover opacity-55" fetchPriority="high" />
        </picture>
        <div
          className="absolute inset-0 -z-20"
          style={{ background: 'radial-gradient(120% 90% at 50% 30% in oklch, oklch(0.21 0.07 272 / 0.35), oklch(0.21 0.07 272 / 0.92) 75%)' }}
        />
        <motion.div className="absolute inset-0 -z-10 mix-blend-screen" style={{ background: glow }} aria-hidden="true" />

        {ready && (
          <>
            {/* palavra gigante atrás dos alunos */}
            <motion.p
              aria-hidden="true"
              style={{ y: wordY }}
              className="pointer-events-none absolute inset-x-0 top-[13%] flex justify-center text-[clamp(5rem,21.5vw,22rem)] leading-[0.8] font-bold tracking-[-0.05em] text-cream select-none md:top-[11%]"
            >
              {WORD.split('').map((ch, i) => (
                <span key={i} className="inline-block overflow-hidden">
                  <motion.span
                    className="inline-block"
                    initial={{ y: '110%' }}
                    animate={{ y: '0%' }}
                    transition={{ duration: 1.1, delay: 0.1 + i * 0.07, ease }}
                  >
                    {ch}
                  </motion.span>
                </span>
              ))}
            </motion.p>

            {/* selo e descrição sob a palavra */}
            <div className="absolute inset-x-0 top-[calc(13%+clamp(4.3rem,18.5vw,19rem))] mx-auto flex max-w-[min(92vw,80rem)] items-start justify-between px-1 md:top-[calc(11%+clamp(4.3rem,18.5vw,19rem))]">
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.75, ease }}
                className="hidden items-center gap-1 sm:flex"
              >
                <Laurel />
                <span className="text-center leading-tight">
                  <span className="block font-serif text-2xl md:text-3xl">25 anos</span>
                  <span className="block font-serif text-sm text-white/70 italic">desde 2001</span>
                </span>
                <Laurel flip />
              </motion.div>
              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.85, ease }}
                className="ml-auto text-right font-serif text-lg leading-snug text-white/85 italic md:text-2xl"
              >
                Recife · Caruaru · Petrolina
              </motion.p>
            </div>

            {/* alunos na frente da palavra */}
            <motion.div
              style={{ y: kidsY, scale: kidsScale }}
              className="absolute inset-x-0 bottom-0 z-10 flex origin-bottom justify-center"
            >
              <motion.img
                initial={{ opacity: 0, y: 80 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.3, delay: 0.35, ease }}
                src="assets/campanha-2027/alunos-motivo-a827357.png"
                alt="Dois estudantes do Colégio Motivo sorrindo, de uniforme"
                width={862}
                height={744}
                className="h-[70dvh] w-auto max-w-none drop-shadow-[0_40px_60px_oklch(0.21_0.07_272/0.6)] md:h-[94dvh]"
              />
            </motion.div>

            {/* véu inferior para leitura */}
            <div
              aria-hidden="true"
              className="absolute inset-x-0 bottom-0 z-10 h-[52%]"
              style={{ background: 'linear-gradient(0deg in oklch, oklch(0.21 0.07 272 / 0.95), oklch(0.21 0.07 272 / 0.55) 45%, transparent)' }}
            />

            {/* chamada central */}
            <motion.div
              style={{ opacity: copyOpacity }}
              className="absolute inset-x-0 bottom-[5%] z-20 mx-auto flex max-w-2xl flex-col items-center px-5 text-center"
            >
              <motion.h1
                initial={{ opacity: 0, y: 24, filter: 'blur(10px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                transition={{ duration: 1, delay: 0.9, ease }}
                className="font-serif text-[clamp(2.2rem,4.6vw,3.8rem)] leading-[0.95] font-normal tracking-normal text-white italic [text-shadow:0_4px_30px_oklch(0.21_0.07_272/0.8)]"
              >
                Inscrições 2027 <span className="block text-brand">Programa de Bolsas</span>
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 1.1, ease }}
                className="mt-4 max-w-md text-[0.95rem] text-white/80"
              >
                Da Educação Infantil ao Ensino Médio. Garanta a vaga do seu filho para 2027.
              </motion.p>
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 1.25, ease }}
                className="mt-7 flex flex-col items-center gap-3"
              >
                <Magnetic>
                  <EnrollButton className="btn shine group bg-cream px-8 text-ink shadow-xl shadow-ink/40 hover:bg-white">
                    Quero me inscrever
                    <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" strokeWidth={2.5} />
                  </EnrollButton>
                </Magnetic>
                <a
                  href={content.edital}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[0.7rem] font-semibold tracking-[0.18em] text-white/75 uppercase underline-offset-4 hover:text-white hover:underline"
                >
                  <FileText className="size-3.5" strokeWidth={2.25} /> Edital do Programa de Bolsas
                </a>
              </motion.div>
            </motion.div>

            {/* indicador de rolagem */}
            <motion.span
              aria-hidden="true"
              className="absolute right-6 bottom-8 z-20 hidden h-10 w-6 justify-center rounded-full border-2 border-white/40 pt-2 md:flex"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.6 }}
            >
              <motion.span
                className="size-1.5 rounded-full bg-white"
                animate={visible ? { y: [0, 12, 0], opacity: [1, 0.2, 1] } : { y: 0 }}
                transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
              />
            </motion.span>
          </>
        )}
      </motion.div>
    </section>
  )
}
