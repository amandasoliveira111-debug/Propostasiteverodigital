import { motion } from "framer-motion";
import { Container } from "../ui/Container";
import { GlowButton } from "../ui/GlowButton";
import { DEFAULT_WA_MESSAGE, waLink } from "../../data/site";

const STATS = [
  { value: "+6", label: "Anos de experiência em marketing digital" },
  { value: "9", label: "Projetos reais entregues e no ar" },
  { value: "24H", label: "Seu site trabalhando por você" },
];

export function Hero() {
  return (
    <section
      id="inicio"
      className="relative overflow-hidden pb-0 pt-24 md:pt-28"
    >
      {/* background */}
      <div className="pointer-events-none absolute inset-0 bg-noise opacity-40" />
      <div className="pointer-events-none absolute -top-40 left-1/2 h-[560px] w-[560px] -translate-x-1/2 rounded-full bg-neon/10 blur-[140px]" />
      <div className="pointer-events-none absolute right-[-10%] top-1/3 h-[380px] w-[380px] rounded-full bg-neon/10 blur-[120px]" />

      <Container className="relative pb-20 lg:pb-28">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-7 inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.03] px-4 py-2 font-mono text-[11px] text-white/70 sm:text-xs"
          >
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-neon shadow-[0_0_8px_rgba(0,255,102,0.8)]" />
            Criação de sites · estratégia digital · vendas
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-display text-balance text-[13vw] leading-[0.92] text-white sm:text-6xl lg:text-[4.4rem]"
          >
            Seu negócio
            <br />
            já existe.
            <br />
            <span className="text-neon">Presença digital</span>
            <br />
            à altura.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.22 }}
            className="mt-7 max-w-xl text-base leading-relaxed text-gray-light/75 sm:text-lg"
          >
            Há mais de 6 anos no mercado do marketing digital, ajudamos
            empresas a se posicionarem melhor, atraírem clientes e venderem
            mais através da internet. Na{" "}
            <span className="font-semibold text-white">Vero Digital</span>,
            criamos sites estratégicos que transformam visitantes em{" "}
            <span className="font-semibold text-neon">
              oportunidades de negócio
            </span>
            .
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.38 }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <GlowButton
              href={waLink(DEFAULT_WA_MESSAGE)}
              target="_blank"
              rel="noopener noreferrer"
              size="lg"
            >
              Quero meu site
            </GlowButton>
            <GlowButton href="#projetos" variant="outline" size="lg" icon={false}>
              Ver nossos projetos
            </GlowButton>
          </motion.div>
        </div>
      </Container>

      <div className="relative border-t border-white/10 bg-black/40">
        <Container className="grid grid-cols-1 divide-y divide-white/10 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {STATS.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="flex flex-col gap-1.5 py-7 sm:px-8"
            >
              <span className="font-display text-4xl text-neon sm:text-5xl">
                {stat.value}
              </span>
              <span className="max-w-[16rem] text-sm text-white/50">
                {stat.label}
              </span>
            </motion.div>
          ))}
        </Container>
      </div>
    </section>
  );
}
