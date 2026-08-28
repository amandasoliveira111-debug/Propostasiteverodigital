import { motion } from "framer-motion";
import { UserX, ShieldAlert, TrendingDown } from "lucide-react";
import { Container } from "../ui/Container";
import { SectionHeading } from "../ui/SectionHeading";
import { RevealGroup, revealItem } from "../ui/Reveal";

const CARDS = [
  {
    number: "01",
    icon: UserX,
    title: "Sem site profissional",
    text: "Seu cliente procura sua empresa, mas não encontra uma apresentação profissional.",
  },
  {
    number: "02",
    icon: ShieldAlert,
    title: "Falta de autoridade",
    text: "Uma presença digital fraca pode fazer o cliente escolher outra empresa.",
  },
  {
    number: "03",
    icon: TrendingDown,
    title: "Clientes indo para o concorrente",
    text: "Enquanto sua empresa não ocupa esse espaço, seus concorrentes podem estar ocupando.",
  },
];

export function ProblemSection() {
  return (
    <section className="relative bg-navy-dark py-24 md:py-32">
      <Container>
        <SectionHeading
          eyebrow="O problema"
          title="Você pode estar perdendo clientes sem perceber."
          align="center"
          className="mx-auto max-w-3xl"
        />

        <RevealGroup
          className="mt-14 grid gap-6 md:grid-cols-3"
          stagger={0.12}
        >
          {CARDS.map(({ number, icon: Icon, title, text }) => (
            <motion.div
              key={number}
              variants={revealItem}
              whileHover={{ y: -8 }}
              className="group relative overflow-hidden rounded-2xl border border-white/10 bg-navy-light/60 p-8 transition-colors duration-300 hover:border-neon/40"
            >
              <div className="pointer-events-none absolute -right-8 -top-8 h-32 w-32 rounded-full bg-neon/0 blur-2xl transition-colors duration-500 group-hover:bg-neon/15" />
              <span className="font-display text-sm font-semibold text-neon/60">
                {number}
              </span>
              <div className="mt-5 flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-neon transition-transform duration-300 group-hover:scale-110 group-hover:border-neon/50">
                <Icon size={22} />
              </div>
              <h3 className="mt-6 font-display text-xl font-semibold text-white">
                {title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-gray-light/70">
                {text}
              </p>
            </motion.div>
          ))}
        </RevealGroup>
      </Container>
    </section>
  );
}
