import { SectionHeader } from "../components/SectionHeader";
import { ArrowUpRight, MapPin } from "lucide-react";
import { Reveal } from "../components/Reveal";
import { PerspectiveGallery } from "../components/PerspectiveGallery";
import { content } from "../content";

const items = content.etapas.map((e) => ({
  ...e,
  id: e.nome,
  title: e.curto,
  image: e.imagem,
}));

export function Etapas() {
  return (
    <section id="etapas" className="bg-cream px-3 pb-24 md:px-8 md:pb-32">
      {/* palco: painel em névoa azul-marinho, mesmo raio dos cards e do CTA final */}
      <div
        className="relative isolate mx-auto max-w-[88rem] overflow-hidden rounded-card bg-sand py-20 md:py-24"
        style={{
          backgroundImage:
            "radial-gradient(60% 50% at 100% 0% in oklab, oklch(0.36 0.14 272 / 0.10), transparent), radial-gradient(40% 40% at 0% 100% in oklab, oklch(0.69 0.17 50 / 0.07), transparent)",
        }}
      >
        <SectionHeader
          eyebrow="Etapas de ensino"
          parts={[
            ["Uma escola para cada "],
            ["fase do seu filho.", "text-navy"],
          ]}
          lead="Passe o mouse pelos cards (ou toque) para escolher a etapa e seguir direto para a pré-inscrição 2027."
        />

        <Reveal delay={0.1} className="mt-12 md:mt-16">
          <PerspectiveGallery
            label="Etapas de ensino"
            items={items}
            renderDetail={(e, i) => (
              <div className="card text-center">
                <p className="text-xs font-semibold tracking-[0.16em] text-brand-ink uppercase">
                  {e.unidade ? (
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="size-3.5" strokeWidth={2.5} /> Só em{" "}
                      {e.unidade}
                    </span>
                  ) : (
                    `Etapa 0${i + 1}`
                  )}
                </p>
                <h3 className="mt-2 text-2xl">
                  {e.nome.replace("Ensino Fundamental – ", "Fundamental · ")}
                </h3>
                <p className="mx-auto mt-2 max-w-lg leading-relaxed">
                  {e.descricao}
                </p>
                <a
                  href={e.atlasUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-brand shine group mt-5"
                >
                  Inscrever nesta etapa
                  <ArrowUpRight
                    className="size-4 transition-transform group-hover:rotate-45"
                    strokeWidth={2.5}
                  />
                </a>
              </div>
            )}
          />
        </Reveal>
      </div>
    </section>
  );
}
