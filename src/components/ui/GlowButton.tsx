import type { ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import { cn } from "../../lib/utils";

type CommonProps = {
  children: ReactNode;
  className?: string;
  variant?: "solid" | "outline" | "ghost";
  size?: "md" | "lg";
  icon?: boolean;
};

type AnchorProps = CommonProps &
  React.AnchorHTMLAttributes<HTMLAnchorElement> & { as?: "a" };

const base =
  "group relative inline-flex items-center justify-center gap-2.5 rounded-full font-bold uppercase tracking-wide transition-all duration-300 ease-out will-change-transform active:scale-[0.97] whitespace-nowrap";

const sizes = {
  md: "px-6 py-3 text-xs md:text-sm",
  lg: "px-8 py-4 text-sm md:text-base",
};

const variants = {
  solid:
    "bg-neon text-black hover:shadow-[0_0_36px_6px_rgba(0,255,102,0.45)] shadow-[0_0_18px_2px_rgba(0,255,102,0.25)] hover:-translate-y-0.5",
  outline:
    "border border-white/20 text-white hover:border-neon hover:bg-neon/10 hover:-translate-y-0.5",
  ghost: "text-white/80 hover:text-neon",
};

export function GlowButton({
  children,
  className,
  variant = "solid",
  size = "md",
  icon = true,
  ...props
}: AnchorProps) {
  return (
    <a className={cn(base, sizes[size], variants[variant], className)} {...props}>
      {children}
      {icon && (
        <ArrowRight
          size={size === "lg" ? 20 : 17}
          className="transition-transform duration-300 group-hover:translate-x-1"
        />
      )}
    </a>
  );
}
