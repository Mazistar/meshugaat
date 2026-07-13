import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Quote — pull quote / epigraph. Serif italicless (Hebrew), indented by silence.
 */
export function Quote({
  children,
  cite,
  className,
}: {
  children: ReactNode;
  cite?: string;
  className?: string;
}) {
  return (
    <figure className={cn("my-12", className)}>
      <blockquote className="font-serif text-subtitle font-light text-ink text-balance">
        {children}
      </blockquote>
      {cite ? (
        <figcaption className="mt-4 text-caption tracking-widest text-ink-faint">
          — {cite}
        </figcaption>
      ) : null}
    </figure>
  );
}
