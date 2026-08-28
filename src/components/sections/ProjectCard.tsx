import { motion } from "framer-motion";
import { ExternalLink, ImageOff } from "lucide-react";
import { BrowserFrame } from "../ui/BrowserFrame";
import type { Project } from "../../data/projects";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <motion.a
      href={project.url}
      target="_blank"
      rel="noopener noreferrer"
      draggable={false}
      whileHover={{ y: -8 }}
      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
      className="group block w-[280px] shrink-0 snap-start sm:w-[340px] md:w-[380px]"
    >
      <BrowserFrame
        url={project.url}
        className="transition-shadow duration-300 group-hover:shadow-[0_0_44px_rgba(0,255,102,0.18)] group-hover:border-neon/30"
      >
        {project.image ? (
          <img
            src={project.image}
            alt={`Site desenvolvido para ${project.name}`}
            draggable={false}
            className="h-full w-full scale-[1.02] object-cover object-top transition-transform duration-500 group-hover:scale-[1.08]"
            loading="lazy"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-2 border border-dashed border-white/10 bg-[repeating-linear-gradient(135deg,rgba(255,255,255,0.02)_0px,rgba(255,255,255,0.02)_10px,transparent_10px,transparent_20px)] text-white/30">
            <ImageOff size={22} />
            <span className="text-xs font-medium uppercase tracking-wide">
              Prévia em breve
            </span>
          </div>
        )}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy-dark/80 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
      </BrowserFrame>

      <div className="mt-4 flex items-center justify-between gap-3 px-1">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.15em] text-neon">
            {project.category}
          </p>
          <p className="mt-1 font-display text-base font-semibold text-white">
            {project.name}
          </p>
        </div>
        <span className="flex shrink-0 items-center gap-1.5 rounded-full border border-white/15 px-3 py-1.5 text-xs font-semibold text-white transition-colors duration-300 group-hover:border-neon group-hover:bg-neon group-hover:text-navy-dark">
          Ver projeto
          <ExternalLink size={12} />
        </span>
      </div>
    </motion.a>
  );
}
