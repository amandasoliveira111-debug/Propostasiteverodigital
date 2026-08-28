import { motion } from "framer-motion";
import { Store, Package, Headset, Award, Globe } from "lucide-react";
import { Container } from "../ui/Container";
import { SectionHeading } from "../ui/SectionHeading";
import { Reveal, RevealGroup, revealItem } from "../ui/Reveal";

const ITEMS = [
  { label: "Fachada", icon: Store, highlight: false },
  { label: "Produto", icon: Package, highlight: false },
  { label: "Atendimento", icon: Headset, highlight: false },
  { label: "Marca", icon: Award, highlight: false },
  { label: "Site", icon: Globe, highlight: true },
];

const CARE_LINES = [
  "Você cuida da fachada.",
  "Cuida dos produtos.",
  "Cuida do atendimento.",
  "Cuida da imagem.",
];

export function ShowcaseSection() {
  return (
    <section className="relative overflow-hidden bg-black py-24 md:py-32">
      <div className="pointer-events-none absolute inset-0 bg-noise opacity-30" />
      <Container className="relative">
        <SectionHeading
          eyebrow="Vitrine digital"
          title="Seu site é a vitrine digital da sua empresa."
          description="Pense na sua empresa como uma loja."
          align="center"
          className="mx-auto max-w-3xl"
        />

        <RevealGroup
          className="mt-14 flex flex-wrap items-center justify-center gap-4 sm:gap-6"
          stagger={0.1}
        >
          {ITEMS.map(({ label, icon: Icon, highlight }) => (
            <motion.div
              key={label}
              variants={revealItem}
              whileHover={{ y: -6 }}
              className={`flex w-28 flex-col items-center gap-3 rounded-2xl border p-5 text-center transition-colors sm:w-32 ${
                highlight
                  ? "border-neon/50 bg-neon/10 shadow-[0_0_30px_rgba(0,255,102,0.2)]"
                  : "border-white/10 bg-white/[0.03]"
              }`}
            >
              <Icon
                size={26}
                className={highlight ? "text-neon" : "text-white/60"}
              />
              <span
                className={`text-xs font-semibold uppercase tracking-wide ${
                  highlight ? "text-neon" : "text-white/70"
                }`}
              >
                {label}
              </span>
            </motion.div>
          ))}
        </RevealGroup>

        <div className="mx-auto mt-20 max-w-2xl text-center">
          <div className="flex flex-col gap-2">
            {CARE_LINES.map((line, i) => (
              <Reveal key={line} delay={i * 0.08}>
                <p className="text-lg text-gray-light/70 sm:text-xl">{line}</p>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.4}>
            <p className="mt-8 text-xl font-medium text-white sm:text-2xl">
              Mas quando alguém procura sua empresa na internet, qual é a{" "}
              <span className="text-gradient-neon">primeira impressão</span>{" "}
              que encontra?
            </p>
          </Reveal>

          <Reveal delay={0.5}>
            <div className="mt-10 rounded-2xl border border-neon/30 bg-neon/[0.06] px-6 py-8 shadow-[0_0_50px_rgba(0,255,102,0.12)] sm:px-10">
              <p className="font-display text-xl font-semibold leading-snug text-white sm:text-2xl">
                Um site profissional transforma essa primeira impressão em{" "}
                <span className="text-gradient-neon">
                  credibilidade, autoridade e confiança.
                </span>
              </p>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
