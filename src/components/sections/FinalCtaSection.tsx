import { Phone } from "lucide-react";
import { Container } from "../ui/Container";
import { GlowButton } from "../ui/GlowButton";
import { Reveal } from "../ui/Reveal";
import { WHATSAPP_NUMBERS, DEFAULT_WA_MESSAGE, waLink } from "../../data/site";

export function FinalCtaSection() {
  return (
    <section
      id="contato"
      className="relative overflow-hidden bg-black py-28 md:py-36"
    >
      <div className="pointer-events-none absolute inset-0 bg-noise opacity-30" />
      <div className="animate-pulse-glow pointer-events-none absolute left-1/2 top-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-neon/15 blur-[180px]" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-neon/40 to-transparent" />

      <Container className="relative flex flex-col items-center text-center">
        <Reveal>
          <h2 className="font-display text-balance text-3xl font-bold leading-[1.1] text-white sm:text-5xl md:text-6xl">
            Seu negócio já existe. Agora vamos construir a{" "}
            <span className="text-gradient-neon">
              presença digital que ele merece.
            </span>
          </h2>
        </Reveal>

        <Reveal delay={0.15}>
          <p className="mt-7 max-w-2xl text-base leading-relaxed text-gray-light/75 sm:text-lg">
            Conte para nós sobre sua empresa e vamos desenvolver um site
            profissional para apresentar sua marca, seus serviços e facilitar
            o contato com seus clientes.
          </p>
        </Reveal>

        <Reveal delay={0.25}>
          <GlowButton
            href={waLink(DEFAULT_WA_MESSAGE)}
            target="_blank"
            rel="noopener noreferrer"
            size="lg"
            className="mt-10 px-10 py-5 text-lg"
          >
            Quero criar meu site
          </GlowButton>
        </Reveal>

        <Reveal delay={0.35}>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            {WHATSAPP_NUMBERS.map((n) => (
              <a
                key={n.digits}
                href={`https://wa.me/${n.digits}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 rounded-full border border-white/15 px-5 py-2.5 text-sm font-medium text-white/70 transition-colors hover:border-neon hover:text-neon"
              >
                <Phone size={14} />
                {n.label}
              </a>
            ))}
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
