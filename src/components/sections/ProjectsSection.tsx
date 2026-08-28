import { ChevronLeft, ChevronRight } from "lucide-react";
import { Container } from "../ui/Container";
import { SectionHeading } from "../ui/SectionHeading";
import { Reveal } from "../ui/Reveal";
import { ProjectCard } from "./ProjectCard";
import { useDragScroll } from "../../hooks/useDragScroll";
import { PROJECTS } from "../../data/projects";

export function ProjectsSection() {
  const { ref, dragHandlers } = useDragScroll<HTMLDivElement>();

  const scrollByCards = (dir: 1 | -1) => {
    const el = ref.current;
    if (!el) return;
    el.scrollBy({ left: dir * 360, behavior: "smooth" });
  };

  return (
    <section id="projetos" className="relative overflow-hidden bg-navy-dark py-24 md:py-32">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            eyebrow="Projetos reais"
            title="Veja na prática o que podemos fazer pela sua empresa"
            description="Você não precisa acreditar apenas no que estamos dizendo. Veja alguns projetos que já desenvolvemos."
            className="max-w-2xl"
          />

          <Reveal delay={0.15}>
            <div className="hidden gap-3 md:flex">
              <button
                aria-label="Anterior"
                onClick={() => scrollByCards(-1)}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-white transition-colors hover:border-neon hover:text-neon"
              >
                <ChevronLeft size={18} />
              </button>
              <button
                aria-label="Próximo"
                onClick={() => scrollByCards(1)}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-white transition-colors hover:border-neon hover:text-neon"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </Reveal>
        </div>
      </Container>

      <Reveal delay={0.2} className="mt-12">
        <div
          ref={ref}
          {...dragHandlers}
          className="no-scrollbar flex cursor-grab gap-6 overflow-x-auto px-6 pb-4 pl-6 pr-6 active:cursor-grabbing md:px-10 lg:pl-[max(2.5rem,calc((100vw-80rem)/2+2.5rem))]"
          style={{ scrollSnapType: "x mandatory" }}
        >
          {PROJECTS.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
          <div className="w-1 shrink-0" />
        </div>
      </Reveal>

      <Container>
        <p className="mt-6 text-center text-xs text-white/30 md:hidden">
          Arraste para o lado para ver mais projetos →
        </p>
      </Container>
    </section>
  );
}
