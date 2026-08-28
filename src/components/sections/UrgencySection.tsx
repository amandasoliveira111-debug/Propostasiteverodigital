import { Container } from "../ui/Container";
import { GlowButton } from "../ui/GlowButton";
import { Reveal } from "../ui/Reveal";
import { waLink } from "../../data/site";

export function UrgencySection() {
  return (
    <section className="relative overflow-hidden bg-navy-dark py-20 md:py-24">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-neon/40 to-transparent" />
      <Container className="flex flex-col items-center gap-6 text-center">
        <Reveal>
          <h2 className="font-display text-balance text-2xl font-semibold leading-snug text-white sm:text-3xl md:text-4xl">
            Quanto mais você adia,{" "}
            <span className="text-gradient-neon">
              mais tempo seu concorrente ocupa esse espaço.
            </span>
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="max-w-xl text-base text-gray-light/70">
            Não continue perdendo oportunidades por não ter uma presença
            digital profissional.
          </p>
        </Reveal>
        <Reveal delay={0.2}>
          <GlowButton
            href={waLink("Olá! Quero meu site hoje com a Vero Digital.")}
            target="_blank"
            rel="noopener noreferrer"
            size="lg"
            className="mt-2"
          >
            Quero meu site hoje
          </GlowButton>
        </Reveal>
      </Container>
    </section>
  );
}
