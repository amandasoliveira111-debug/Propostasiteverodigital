import type { ComponentType } from "react";
import { Search, MessageCircle, Globe, Users } from "lucide-react";
import { motion } from "framer-motion";
import { Container } from "../ui/Container";
import { Reveal, RevealGroup, revealItem } from "../ui/Reveal";
import { InstagramIcon } from "../ui/icons";

const CHIPS = [
  { label: "Google", icon: Search },
  { label: "Instagram", icon: InstagramIcon },
  { label: "WhatsApp", icon: MessageCircle },
  { label: "Site", icon: Globe },
  { label: "Concorrentes", icon: Users },
];

type IconType = ComponentType<{ size?: number; className?: string }>;

function SearchChip({ label, icon: Icon }: { label: string; icon: IconType }) {
  return (
    <motion.div
      variants={revealItem}
      whileHover={{ y: -4, borderColor: "rgba(0,255,102,0.5)" }}
      className="flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-5 py-2.5 text-sm font-medium text-white/80 transition-colors"
    >
      <Icon size={16} className="text-neon" />
      {label}
    </motion.div>
  );
}

function Clock24() {
  return (
    <div className="relative flex h-32 w-32 items-center justify-center sm:h-36 sm:w-36">
      <div className="animate-spin-slow absolute inset-0 rounded-full border border-dashed border-neon/30" />
      <div className="animate-pulse-glow absolute inset-3 rounded-full bg-neon/10 blur-xl" />
      <div className="relative flex h-24 w-24 items-center justify-center rounded-full border border-neon/50 bg-navy-light shadow-[0_0_40px_rgba(0,255,102,0.25)] sm:h-28 sm:w-28">
        <span className="font-display text-3xl font-bold text-neon sm:text-4xl">
          24H
        </span>
      </div>
    </div>
  );
}

export function ImpactSection() {
  return (
    <section className="relative overflow-hidden bg-black py-24 md:py-32">
      <div className="pointer-events-none absolute inset-0 bg-noise opacity-30" />
      <div className="pointer-events-none absolute left-1/2 top-0 h-px w-full max-w-4xl -translate-x-1/2 bg-gradient-to-r from-transparent via-white/15 to-transparent" />

      <Container className="relative flex flex-col items-center text-center">
        <Reveal>
          <h2 className="font-display text-balance text-3xl font-semibold leading-[1.12] text-white sm:text-4xl md:text-5xl">
            Se o seu cliente pesquisar pelo seu negócio hoje,{" "}
            <span className="text-gradient-neon">o que ele vai encontrar?</span>
          </h2>
        </Reveal>

        <Reveal delay={0.12}>
          <p className="mt-6 max-w-2xl text-base text-gray-light/75 sm:text-lg">
            Antes de contratar uma empresa, comprar um produto ou agendar um
            serviço, o cliente pesquisa na internet.
          </p>
        </Reveal>

        <RevealGroup
          className="mt-10 flex flex-wrap items-center justify-center gap-3"
          stagger={0.08}
        >
          {CHIPS.map(({ label, icon }) => (
            <SearchChip key={label} label={label} icon={icon} />
          ))}
        </RevealGroup>

        <Reveal delay={0.1} className="mt-16 max-w-xl">
          <p className="text-lg text-white/90 sm:text-xl">
            Seu Instagram é importante.{" "}
            <span className="text-white/50">
              Mas ele não deve ser sua única vitrine.
            </span>
          </p>
        </Reveal>

        <Reveal delay={0.18} className="mt-14 flex flex-col items-center gap-5">
          <Clock24 />
          <p className="font-display text-xl font-semibold text-white sm:text-2xl">
            Seu site trabalha por você{" "}
            <span className="text-gradient-neon">24 horas por dia.</span>
          </p>
        </Reveal>
      </Container>
    </section>
  );
}
