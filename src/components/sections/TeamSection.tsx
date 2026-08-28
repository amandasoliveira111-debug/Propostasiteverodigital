import { motion } from "framer-motion";
import { Container } from "../ui/Container";
import { SectionHeading } from "../ui/SectionHeading";
import { Reveal, RevealGroup, revealItem } from "../ui/Reveal";

const INDICATORS = [
  { top: "+6 ANOS", bottom: "Marketing digital" },
  { top: "Sites", bottom: "Estratégicos" },
  { top: "Vendas", bottom: "E performance" },
];

function TeamPhoto({
  src,
  name,
  delay,
}: {
  src: string;
  name: string;
  delay: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -6 }}
      className="group relative w-full max-w-[280px] overflow-hidden rounded-3xl border border-white/10 shadow-2xl"
    >
      <div className="absolute inset-0 z-10 bg-gradient-to-t from-navy-dark via-navy-dark/10 to-transparent" />
      <img
        src={src}
        alt={name}
        className="aspect-[3/4] w-full object-cover transition-transform duration-700 group-hover:scale-105"
        loading="lazy"
      />
      <div className="absolute inset-x-0 bottom-0 z-20 p-5">
        <p className="font-display text-lg font-semibold text-white">
          {name}
        </p>
      </div>
      <div className="pointer-events-none absolute inset-0 z-20 rounded-3xl ring-1 ring-inset ring-white/10 transition-all duration-300 group-hover:ring-neon/50" />
    </motion.div>
  );
}

export function TeamSection() {
  return (
    <section id="sobre" className="relative bg-navy-dark py-24 md:py-32">
      <Container className="grid items-center gap-16 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="flex justify-center gap-5 lg:justify-start">
          <TeamPhoto
            src="/assets/img/amanda-oliveira.webp"
            name="Amanda Oliveira"
            delay={0}
          />
          <div className="mt-10">
            <TeamPhoto
              src="/assets/img/bruno-magliarelli.webp"
              name="Bruno Magliarelli"
              delay={0.15}
            />
          </div>
        </div>

        <div>
          <SectionHeading
            eyebrow="Quem faz acontecer"
            title="Por trás da Vero Digital"
          />

          <Reveal delay={0.1}>
            <p className="mt-6 text-base leading-relaxed text-gray-light/80 sm:text-lg">
              Somos{" "}
              <span className="font-semibold text-white">
                Amanda Oliveira
              </span>{" "}
              e{" "}
              <span className="font-semibold text-white">
                Bruno Magliarelli
              </span>{" "}
              e trabalhamos com criação de sites, estratégias digitais,
              vendas e tráfego pago.
            </p>
          </Reveal>

          <Reveal delay={0.18}>
            <p className="mt-4 text-base leading-relaxed text-gray-light/70 sm:text-lg">
              Há mais de 6 anos no mercado do marketing digital, entendemos
              como as empresas podem usar a internet para atrair atenção,
              criar conexão e transformar pessoas interessadas em clientes.
            </p>
          </Reveal>

          <RevealGroup className="mt-10 grid grid-cols-3 gap-4" stagger={0.1}>
            {INDICATORS.map((item) => (
              <motion.div
                key={item.top}
                variants={revealItem}
                className="rounded-xl border border-white/10 bg-white/[0.03] px-3 py-5 text-center"
              >
                <p className="font-display text-base font-bold text-neon sm:text-lg">
                  {item.top}
                </p>
                <p className="mt-1 text-[11px] uppercase tracking-wide text-white/50 sm:text-xs">
                  {item.bottom}
                </p>
              </motion.div>
            ))}
          </RevealGroup>
        </div>
      </Container>
    </section>
  );
}
