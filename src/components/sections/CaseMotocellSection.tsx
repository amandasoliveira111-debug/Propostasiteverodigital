import { Container } from "../ui/Container";
import { SectionHeading } from "../ui/SectionHeading";
import { Reveal } from "../ui/Reveal";
import { BrowserFrame } from "../ui/BrowserFrame";
import { PhoneFrame } from "../ui/PhoneFrame";
import { VideoPlayer } from "../ui/VideoPlayer";
import { PROJECTS } from "../../data/projects";

const project = PROJECTS.find((p) => p.slug === "motocell")!;

export function CaseMotocellSection() {
  return (
    <section className="relative bg-navy-dark py-24 md:py-32">
      <Container>
        <SectionHeading
          eyebrow="Bruno Assistência Técnica"
          title="Um site para apresentar o negócio de forma profissional"
          align="center"
          className="mx-auto max-w-3xl"
        />

        <div className="mt-16 grid items-center gap-12 lg:grid-cols-[1.2fr_0.8fr]">
          <Reveal direction="right">
            <BrowserFrame url={project.url} className="glow-neon-lg">
              <img
                src={project.image}
                alt="Site MotoCell — Assistência Técnica"
                className="h-full w-full object-cover object-top"
                loading="lazy"
              />
            </BrowserFrame>
          </Reveal>

          <Reveal direction="left" className="mx-auto">
            <span className="mb-3 block text-center text-xs font-semibold uppercase tracking-[0.2em] text-neon">
              Veja o site em funcionamento
            </span>
            <PhoneFrame className="glow-neon">
              <VideoPlayer
                src="/assets/video/case-motocell-demo.mp4"
                poster="/assets/img/poster-motocell-demo.webp"
                label="Navegando pelo site"
              />
            </PhoneFrame>
          </Reveal>
        </div>

        <Reveal delay={0.1}>
          <p className="mx-auto mt-14 max-w-2xl text-center text-base leading-relaxed text-gray-light/75 sm:text-lg">
            A MotoCell precisava transmitir confiança para quem chega até ela
            pela internet. Criamos um site direto, com identidade visual
            própria e um caminho claro até o orçamento pelo WhatsApp.
          </p>
        </Reveal>
      </Container>
    </section>
  );
}
