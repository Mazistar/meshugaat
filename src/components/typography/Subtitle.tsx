import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Subtitle — sub-headings within a section.
 */
export function Subtitle({
  children,
  as: Tag = "h3",
  className,
}: {
  children: ReactNode;
  as?: "h2" | "h3" | "h4" | "p";
  className?: string;
}) {
  return (
    <Tag className={cn("font-serif text-subtitle font-medium text-ink text-balance", className)}>
      {children}
    </Tag>
  );
}
