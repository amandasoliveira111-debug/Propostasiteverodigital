import { Check } from "lucide-react";
import { Container } from "../ui/Container";
import { SectionHeading } from "../ui/SectionHeading";
import { GlowButton } from "../ui/GlowButton";
import { Reveal } from "../ui/Reveal";
import { waLink } from "../../data/site";

const BENEFITS = [
  "Criação completa do site",
  "Design profissional",
  "Estrutura estratégica",
  "Responsivo para celular",
  "Botões de contato",
  "Estrutura para divulgação",
  "Apresentação personalizada",
];

export function OfferSection() {
  return (
    <section id="oferta" className="relative overflow-hidden bg-black py-24 md:py-32">
      <div className="pointer-events-none absolute inset-0 bg-noise opacity-30" />
      <div className="animate-pulse-glow pointer-events-none absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-neon/10 blur-[150px]" />

      <Container className="relative">
        <SectionHeading
          eyebrow="Oferta"
          title="Seu site profissional pode começar hoje."
          align="center"
          className="mx-auto max-w-2xl"
        />

        <Reveal delay={0.15} className="mx-auto mt-14 max-w-lg">
          <div className="relative overflow-hidden rounded-3xl border border-neon/40 bg-navy-light/60 p-8 shadow-[0_0_70px_rgba(0,255,102,0.18)] sm:p-10">
            <div className="pointer-events-none absolute -right-16 -top-16 h-52 w-52 rounded-full bg-neon/15 blur-3xl" />

            <div className="relative text-center">
              <div className="flex items-end justify-center gap-2">
                <span className="font-display text-2xl font-semibold text-white/70">
                  R$
                </span>
                <span className="font-display text-6xl font-bold leading-none text-white sm:text-7xl">
                  149,99
                </span>
              </div>
              <p className="mt-3 text-sm text-gray-light/60">
                Ou 2x de R$165,76 no cartão de crédito.
              </p>
            </div>

            <ul className="relative mt-8 flex flex-col gap-3.5">
              {BENEFITS.map((item) => (
                <li key={item} className="flex items-center gap-3 text-sm text-white/85 sm:text-base">
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-neon/15">
                    <Check size={12} className="text-neon" />
                  </span>
                  {item}
                </li>
              ))}
            </ul>

            <GlowButton
              href={waLink(
                "Olá! Quero garantir meu site com a Vero Digital.",
              )}
              target="_blank"
              rel="noopener noreferrer"
              size="lg"
              className="relative mt-9 w-full"
            >
              Quero garantir meu site
            </GlowButton>

            <p className="relative mt-4 text-center text-xs text-white/40">
              Comece agora a construir uma presença digital profissional para
              sua empresa.
            </p>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
