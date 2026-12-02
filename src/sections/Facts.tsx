import { GraduationCap, MapPin, Building2, Sparkles } from 'lucide-react'
import { Reveal } from '../components/Reveal'

const facts = [
  { icon: Sparkles, big: '25 anos', small: 'de história, desde 2001' },
  { icon: Building2, big: '4 unidades', small: 'Boa Viagem, Casa Forte, Caruaru e Petrolina' },
  { icon: MapPin, big: '3 cidades', small: 'Recife, Caruaru e Petrolina' },
  { icon: GraduationCap, big: 'Infantil ao Médio', small: 'e turma Pré-ITA/IME' },
]

export function Facts() {
  return (
    <section aria-label="O Motivo em números" className="relative z-10 -mt-px bg-cream px-5 pt-0">
      <Reveal className="mx-auto max-w-6xl -translate-y-10">
        <ul className="hairline grid grid-cols-2 gap-1.5 rounded-[28px] bg-white p-1.5 shadow-xl shadow-ink/5 md:grid-cols-4">
          {facts.map(({ icon: Icon, big, small }) => (
            <li key={big} className="rounded-[22px] bg-sand/60 px-5 py-5">
              <Icon className="size-5 text-brand" strokeWidth={2.25} />
              <p className="mt-3 text-xl font-bold text-ink md:text-2xl">{big}</p>
              <p className="mt-0.5 text-sm leading-snug text-text">{small}</p>
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  )
}
