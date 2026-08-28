import { motion } from "framer-motion";
import {
  Target,
  Palette,
  Smartphone,
  MessageCircle,
  Globe2,
  HeartHandshake,
} from "lucide-react";
import { Container } from "../ui/Container";
import { SectionHeading } from "../ui/SectionHeading";
import { RevealGroup, revealItem } from "../ui/Reveal";

const CARDS = [
  {
    number: "01",
    icon: Target,
    title: "Apresentação estratégica",
    text: "Organizamos as informações para que seu cliente entenda rapidamente o que sua empresa oferece.",
  },
  {
    number: "02",
    icon: Palette,
    title: "Design profissional",
    text: "Uma apresentação moderna alinhada à identidade da sua marca.",
  },
  {
    number: "03",
    icon: Smartphone,
    title: "Experiência mobile",
    text: "Seu site preparado para clientes que chegam pelo Instagram, WhatsApp, Google e redes sociais.",
  },
  {
    number: "04",
    icon: MessageCircle,
    title: "Facilidade de contato",
    text: "Chamadas para ação e acesso ao WhatsApp para facilitar o próximo passo.",
  },
  {
    number: "05",
    icon: Globe2,
    title: "Presença digital",
    text: "Estrutura pensada para fortalecer sua presença online.",
  },
  {
    number: "06",
    icon: HeartHandshake,
    title: "Foco no cliente",
    text: "Cada seção é pensada para responder dúvidas e conduzir o visitante até o contato.",
  },
];

export function DeliverablesSection() {
  return (
    <section className="relative bg-navy-dark py-24 md:py-32">
      <Container>
        <SectionHeading
          eyebrow="O que entregamos"
          title="O que fazemos no seu site?"
          align="center"
          className="mx-auto max-w-3xl"
        />

        <RevealGroup
          className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
          stagger={0.08}
        >
          {CARDS.map(({ number, icon: Icon, title, text }) => (
            <motion.div
              key={number}
              variants={revealItem}
              whileHover={{ y: -6, borderColor: "rgba(0,255,102,0.4)" }}
              className="rounded-2xl border border-white/10 bg-navy-light/50 p-7 transition-colors"
            >
              <div className="flex items-center justify-between">
                <div className="flex h-11 w-11 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-neon">
                  <Icon size={20} />
                </div>
                <span className="font-display text-xs font-semibold text-white/30">
                  {number}
                </span>
              </div>
              <h3 className="mt-5 font-display text-lg font-semibold text-white">
                {title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-gray-light/70">
                {text}
              </p>
            </motion.div>
          ))}
        </RevealGroup>
      </Container>
    </section>
  );
}
