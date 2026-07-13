import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Eyebrow — small label above a heading. Letter-spaced, muted.
 */
export function Eyebrow({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <p
      className={cn(
        "text-caption font-medium uppercase tracking-[0.2em] text-ink-faint",
        className,
      )}
    >
      {children}
    </p>
  );
}
