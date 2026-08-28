import type { ReactNode } from "react";
import { Lock } from "lucide-react";
import { cn } from "../../lib/utils";

export function BrowserFrame({
  url,
  children,
  className,
}: {
  url: string;
  children: ReactNode;
  className?: string;
}) {
  const cleanUrl = url.replace(/^https?:\/\//, "").replace(/\/$/, "");
  return (
    <div
      className={cn(
        "overflow-hidden rounded-xl border border-white/10 bg-navy-light shadow-2xl",
        className,
      )}
    >
      <div className="flex items-center gap-3 border-b border-white/10 bg-navy-dark/80 px-4 py-2.5">
        <div className="flex gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
        </div>
        <div className="ml-2 flex flex-1 items-center gap-1.5 rounded-full bg-white/5 px-3 py-1 text-[11px] text-white/40">
          <Lock size={10} />
          <span className="truncate">{cleanUrl}</span>
        </div>
      </div>
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-navy">
        {children}
      </div>
    </div>
  );
}
