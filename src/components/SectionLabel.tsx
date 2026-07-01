import type { ReactNode } from "react";

export function SectionLabel({ children }: { children: ReactNode }) {
  return (
    <span className="text-[10px] sm:text-xs font-mono uppercase tracking-[0.2em] text-zinc-500">
      {children}
    </span>
  );
}
