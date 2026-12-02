import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Display — the largest typographic voice on the site.
 * Serif, oversized, for hero statements only. One per page at most.
 */
export function Display({
  children,
  as: Tag = "h1",
  className,
}: {
  children: ReactNode;
  as?: "h1" | "h2" | "p";
  className?: string;
}) {
  return (
    <Tag
      className={cn(
        "font-serif text-display font-medium tracking-tight text-ink text-balance",
        className,
      )}
    >
      {children}
    </Tag>
  );
}
