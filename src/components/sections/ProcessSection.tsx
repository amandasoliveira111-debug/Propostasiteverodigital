import { Check } from "lucide-react";
import { Container } from "../ui/Container";
import { SectionHeading } from "../ui/SectionHeading";
import { Reveal } from "../ui/Reveal";

const STEPS = [
  {
    title: "Você nos conta sobre sua empresa",
    text: "Entendemos seu negócio, seu público e o que precisa ser apresentado no site.",
    tags: ["Briefing", "Objetivos", "Público-alvo"],
  },
  {
    title: "Definimos a estrutura",
    text: "Organizamos as seções, os textos e o caminho que o visitante vai percorrer até o contato.",
    tags: ["Seções", "Conteúdo", "Jornada do visitante"],
  },
  {
    title: "Desenvolvemos o projeto",
    text: "Construímos o site com design responsivo, identidade visual própria e foco em performance.",
    tags: ["Design", "Responsivo", "Performance"],
  },
  {
    title: "Deixamos tudo estratégico",
    text: "Cada botão, cada texto e cada seção pensados para conduzir o visitante até o WhatsApp.",
    tags: ["Chamadas para ação", "SEO básico", "Botão de contato"],
  },
  {
    title: "Sua empresa ganha uma nova vitrine digital",
    text: "Seu site vai ao ar, pronto para atrair, apresentar e converter clientes 24 horas por dia.",
    tags: ["Publicação", "Suporte", "Pronto para divulgar"],
  },
];

export function ProcessSection() {
  return (
    <section id="como-funciona" className="relative bg-black py-24 md:py-32">
      <Container>
        <SectionHeading
          eyebrow="Como funciona"
          title="Do primeiro contato à sua vitrine no ar."
        />

        <div className="mt-16 flex flex-col">
          {STEPS.map((step, i) => (
            <Reveal key={step.title} delay={i * 0.05}>
              <div className="grid grid-cols-[3rem_1fr] gap-x-6 gap-y-3 border-t border-white/10 py-8 sm:grid-cols-[5rem_1fr] sm:gap-x-10">
                <span className="font-display text-3xl text-white/15 sm:text-5xl">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="font-display text-xl text-white sm:text-2xl">
                    {step.title}
                  </h3>
                  <p className="mt-2 max-w-2xl text-sm text-gray-light/70 sm:text-base">
                    {step.text}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
                    {step.tags.map((tag) => (
                      <span
                        key={tag}
                        className="flex items-center gap-1.5 text-xs text-white/50 sm:text-sm"
                      >
                        <Check size={13} className="shrink-0 text-neon" />
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
          <div className="border-t border-white/10" />
        </div>
      </Container>
    </section>
  );
}
