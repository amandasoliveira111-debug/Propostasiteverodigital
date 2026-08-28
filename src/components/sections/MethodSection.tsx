import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { Container } from "../ui/Container";
import { Reveal, RevealGroup, revealItem } from "../ui/Reveal";

const STEPS = [
  "Atenção",
  "Interesse",
  "Conexão",
  "Confiança",
  "Contato",
  "Oportunidade",
];

export function MethodSection() {
  return (
    <section className="relative overflow-hidden bg-black py-24 md:py-32">
      <Container className="text-center">
        <Reveal>
          <h2 className="font-display text-balance text-4xl leading-[0.98] text-white sm:text-5xl">
            Não criamos apenas
            <br />
            sites bonitos.
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="mt-4 font-display text-2xl text-neon sm:text-3xl">
            Criamos sites pensados para vender.
          </p>
        </Reveal>

        <RevealGroup
          className="mx-auto mt-16 flex max-w-4xl flex-wrap items-center justify-center gap-3"
          stagger={0.06}
        >
          {STEPS.map((step, i) => (
            <motion.div key={step} className="contents">
              <motion.span
                variants={revealItem}
                className={`rounded-full border px-5 py-2.5 font-mono text-xs font-medium sm:text-sm ${
                  i === 0
                    ? "border-neon bg-neon/10 text-neon shadow-[0_0_20px_rgba(0,255,102,0.2)]"
                    : "border-white/15 text-white/70"
                }`}
              >
                {step}
              </motion.span>
              {i < STEPS.length - 1 && (
                <ArrowRight size={16} className="shrink-0 text-white/25" />
              )}
            </motion.div>
          ))}
        </RevealGroup>
      </Container>
    </section>
  );
}
