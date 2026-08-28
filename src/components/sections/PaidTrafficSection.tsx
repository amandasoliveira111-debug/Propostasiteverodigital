import { Plus, Equal, Globe, Target, TrendingUp, Rocket } from "lucide-react";
import { Container } from "../ui/Container";
import { SectionHeading } from "../ui/SectionHeading";
import { GlowButton } from "../ui/GlowButton";
import { Reveal, RevealGroup, revealItem } from "../ui/Reveal";
import { motion } from "framer-motion";
import { TRAFFIC_LANDING_URL } from "../../data/site";

const PARTS = [
  { icon: Globe, label: "Criação de sites" },
  { icon: Target, label: "Estratégia digital" },
  { icon: TrendingUp, label: "Tráfego pago" },
];

export function PaidTrafficSection() {
  return (
    <section className="relative bg-black py-24 md:py-32">
      <Container>
        <SectionHeading
          eyebrow="Vai além do site"
          title="Sua empresa precisa de mais do que um site?"
          description="Também trabalhamos com estratégias digitais e tráfego pago para ajudar empresas a alcançar mais pessoas e gerar novas oportunidades."
          align="center"
          className="mx-auto max-w-2xl"
        />

        <Reveal delay={0.15}>
          <div className="mx-auto mt-14 max-w-3xl rounded-3xl border border-white/10 bg-navy-light/50 p-8 sm:p-10">
            <RevealGroup
              className="flex flex-wrap items-center justify-center gap-4 sm:gap-6"
              stagger={0.1}
            >
              {PARTS.map(({ icon: Icon, label }, i) => (
                <motion.div key={label} className="contents">
                  <motion.div
                    variants={revealItem}
                    className="flex flex-col items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.03] px-6 py-6 text-center"
                  >
                    <Icon size={24} className="text-neon" />
                    <span className="text-sm font-semibold text-white sm:text-base">
                      {label}
                    </span>
                  </motion.div>
                  {i < PARTS.length - 1 && (
                    <Plus size={20} className="shrink-0 text-white/25" />
                  )}
                </motion.div>
              ))}
              <Equal size={20} className="shrink-0 text-white/25" />
              <motion.div
                variants={revealItem}
                className="flex flex-col items-center gap-3 rounded-2xl border border-neon/40 bg-neon/10 px-6 py-6 text-center shadow-[0_0_30px_rgba(0,255,102,0.2)]"
              >
                <Rocket size={24} className="text-neon" />
                <span className="text-sm font-bold text-neon sm:text-base">
                  Crescimento
                </span>
              </motion.div>
            </RevealGroup>
          </div>
        </Reveal>

        <Reveal delay={0.2} className="mt-10 flex justify-center">
          <GlowButton
            href={TRAFFIC_LANDING_URL}
            target="_blank"
            rel="noopener noreferrer"
            variant="outline"
            size="lg"
          >
            Conhecer nosso trabalho de tráfego
          </GlowButton>
        </Reveal>
      </Container>
    </section>
  );
}
