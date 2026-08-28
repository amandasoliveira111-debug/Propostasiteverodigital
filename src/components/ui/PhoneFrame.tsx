import type { ReactNode } from "react";
import { cn } from "../../lib/utils";

export function PhoneFrame({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "relative mx-auto w-full max-w-[260px] rounded-[2.2rem] border-[6px] border-navy-light bg-navy-light p-1.5 shadow-2xl",
        className,
      )}
    >
      <div className="absolute left-1/2 top-1.5 z-10 h-4 w-24 -translate-x-1/2 rounded-full bg-navy-dark" />
      <div className="relative aspect-[9/19.5] w-full overflow-hidden rounded-[1.7rem] bg-navy-dark">
        {children}
      </div>
    </div>
  );
}
