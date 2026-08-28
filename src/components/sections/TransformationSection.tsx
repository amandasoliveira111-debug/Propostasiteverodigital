import { ArrowDown, X, Check } from "lucide-react";
import { Container } from "../ui/Container";
import { SectionHeading } from "../ui/SectionHeading";
import { Reveal } from "../ui/Reveal";

const BEFORE = [
  "Sem site",
  "Pouca autoridade",
  "Cliente pesquisa",
  "Não encontra",
  "Vai para o concorrente",
];

const AFTER = [
  "Site profissional",
  "Autoridade",
  "Confiança",
  "Contato",
  "Oportunidade",
];

function FlowColumn({
  label,
  items,
  variant,
}: {
  label: string;
  items: string[];
  variant: "before" | "after";
}) {
  const isAfter = variant === "after";
  return (
    <div className="flex flex-1 flex-col items-center">
      <span
        className={`mb-6 rounded-full px-5 py-1.5 text-xs font-bold uppercase tracking-[0.2em] ${
          isAfter
            ? "bg-neon text-navy-dark"
            : "border border-white/15 text-white/40"
        }`}
      >
        {label}
      </span>
      <div className="flex flex-col items-center gap-3">
        {items.map((item, i) => (
          <div key={item} className="flex flex-col items-center gap-3">
            <Reveal delay={i * 0.08}>
              <div
                className={`flex items-center gap-2.5 rounded-xl border px-5 py-3 text-sm font-medium ${
                  isAfter
                    ? "border-neon/40 bg-neon/[0.07] text-white"
                    : "border-white/10 bg-white/[0.02] text-white/50"
                }`}
              >
                {isAfter ? (
                  <Check size={15} className="shrink-0 text-neon" />
                ) : (
                  <X size={15} className="shrink-0 text-white/30" />
                )}
                {item}
              </div>
            </Reveal>
            {i < items.length - 1 && (
              <ArrowDown
                size={16}
                className={isAfter ? "text-neon/40" : "text-white/15"}
              />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export function TransformationSection() {
  return (
    <section className="relative overflow-hidden bg-navy-dark py-24 md:py-32">
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-neon/5 blur-[160px]" />
      <Container className="relative">
        <SectionHeading
          eyebrow="Transformação"
          title="Agora imagine isso na sua empresa."
          align="center"
          className="mx-auto max-w-3xl"
        />

        <div className="mt-16 flex flex-col gap-14 sm:flex-row sm:justify-center sm:gap-10 lg:gap-20">
          <FlowColumn label="Antes" items={BEFORE} variant="before" />
          <FlowColumn label="Depois" items={AFTER} variant="after" />
        </div>
      </Container>
    </section>
  );
}
