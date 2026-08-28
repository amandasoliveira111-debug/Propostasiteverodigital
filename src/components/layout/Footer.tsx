import { Container } from "../ui/Container";
import { GlowButton } from "../ui/GlowButton";
import { InstagramIcon } from "../ui/icons";
import { Logo } from "../ui/Logo";
import {
  NAV_LINKS,
  INSTAGRAM_URL,
  DEFAULT_WA_MESSAGE,
  waLink,
} from "../../data/site";

export function Footer() {
  return (
    <footer className="relative border-t border-white/10 bg-black">
      <Container className="grid gap-10 py-14 md:grid-cols-[1.3fr_1fr_1fr] md:py-16">
        <div className="flex flex-col gap-4">
          <Logo />
          <p className="max-w-xs text-sm text-gray-light/60">
            Criação de Sites • Estratégias Digitais • Tráfego Pago
          </p>
          <div className="flex gap-3 pt-1">
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram da Vero Digital"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white/70 transition-colors hover:border-neon hover:text-neon"
            >
              <InstagramIcon size={18} />
            </a>
          </div>
        </div>

        <div className="flex flex-col gap-3">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-white/40">
            Navegação
          </span>
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="w-fit text-sm text-gray-light/70 transition-colors hover:text-neon"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="flex flex-col gap-4">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-white/40">
            Contato
          </span>
          <GlowButton
            href={waLink(DEFAULT_WA_MESSAGE)}
            target="_blank"
            rel="noopener noreferrer"
            size="md"
            className="w-fit"
          >
            Falar no WhatsApp
          </GlowButton>
          <a
            href="https://wa.me/5511960121500"
            target="_blank"
            rel="noopener noreferrer"
            className="w-fit text-sm text-gray-light/70 transition-colors hover:text-neon"
          >
            +55 11 96012-1500
          </a>
          <a
            href="https://wa.me/5511983525537"
            target="_blank"
            rel="noopener noreferrer"
            className="w-fit text-sm text-gray-light/70 transition-colors hover:text-neon"
          >
            +55 11 98352-5537
          </a>
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="w-fit text-sm text-gray-light/70 transition-colors hover:text-neon"
          >
            @verodigital_oficial
          </a>
        </div>
      </Container>

      <div className="border-t border-white/5 py-6">
        <Container className="flex flex-col items-center justify-between gap-2 text-xs text-white/35 sm:flex-row">
          <p>© {new Date().getFullYear()} Vero Digital — Todos os direitos reservados.</p>
          <p>Feito com estratégia, design e performance.</p>
        </Container>
      </div>
    </footer>
  );
}
