import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Section — vertical rhythm. Whitespace is the primary design element:
 * sections breathe via the `--spacing-section` scale, not dividers.
 */
export function Section({
  children,
  size = "default",
  className,
}: {
  children: ReactNode;
  size?: "default" | "large";
  className?: string;
}) {
  return (
    <section
      className={cn(
        size === "large" ? "py-section-lg" : "py-section",
        className,
      )}
    >
      {children}
    </section>
  );
}
