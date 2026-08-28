import { Container } from "../ui/Container";
import { SectionHeading } from "../ui/SectionHeading";
import { Reveal } from "../ui/Reveal";
import { BrowserFrame } from "../ui/BrowserFrame";
import { PhoneFrame } from "../ui/PhoneFrame";
import { VideoPlayer } from "../ui/VideoPlayer";
import { PROJECTS } from "../../data/projects";

const project = PROJECTS.find((p) => p.slug === "jaqueline")!;

export function CaseJaquelineSection() {
  return (
    <section id="case-jaqueline" className="relative bg-black py-24 md:py-32">
      <Container>
        <SectionHeading
          eyebrow="Case Jaqueline"
          title="Um site feito para valorizar sua marca"
          align="center"
          className="mx-auto max-w-3xl"
        />

        <Reveal delay={0.1} className="mx-auto mt-14 max-w-4xl">
          <BrowserFrame url={project.url} className="glow-neon-lg">
            <img
              src={project.image}
              alt="Site desenvolvido para Jaqueline Oliveira Almeida"
              className="h-full w-full object-cover object-top"
              loading="lazy"
            />
          </BrowserFrame>
        </Reveal>

        <Reveal delay={0.15}>
          <p className="mx-auto mt-8 max-w-2xl text-center text-base leading-relaxed text-gray-light/75 sm:text-lg">
            A Jaqueline confiou em nosso trabalho para desenvolver uma
            presença digital mais profissional para sua empresa.
          </p>
        </Reveal>

        <Reveal delay={0.2}>
          <p className="mx-auto mt-3 max-w-2xl text-center text-sm text-white/40">
            Mas não queremos apenas mostrar o site.
          </p>
        </Reveal>

        <div className="mt-20 grid items-center gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <Reveal direction="right" className="mx-auto">
            <PhoneFrame className="glow-neon">
              <VideoPlayer
                src="/assets/video/case-jaqueline-whatsapp.mp4"
                poster="/assets/img/poster-jaqueline-whatsapp.webp"
                label="Reação real no WhatsApp"
              />
            </PhoneFrame>
          </Reveal>

          <Reveal direction="left">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-neon">
              Prova real
            </span>
            <h3 className="mt-3 font-display text-2xl font-semibold text-white sm:text-3xl">
              Veja o que a própria Jaqueline achou
            </h3>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-gray-light/70 sm:text-base">
              Assim que recebeu o link do site pronto, a Jaqueline respondeu
              na hora — em áudio, direto pelo WhatsApp. Sem roteiro, sem
              edição.
            </p>
            <p className="mt-6 text-sm font-medium text-white/50">
              Experiência real de uma cliente.
            </p>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
