import { cn } from "../../lib/utils";

export function Logo({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-center gap-2.5", className)}>
      <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-neon/40 bg-neon/10">
        <svg width="16" height="16" viewBox="0 0 64 64" fill="none">
          <path
            d="M8 12L32 52L56 12"
            stroke="#00FF66"
            strokeWidth="9"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
      <span className="font-display leading-[0.95] text-white">
        <span className="block text-[15px] font-semibold tracking-[0.08em]">
          VERO
        </span>
        <span className="block text-[10px] font-medium tracking-[0.35em] text-neon">
          DIGITAL
        </span>
      </span>
    </div>
  );
}
