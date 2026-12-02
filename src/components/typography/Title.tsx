import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Title — section and page headings. Serif, quiet, unhurried.
 */
export function Title({
  children,
  as: Tag = "h2",
  className,
}: {
  children: ReactNode;
  as?: "h1" | "h2" | "h3";
  className?: string;
}) {
  return (
    <Tag
      className={cn(
        "font-serif text-title font-medium tracking-tight text-ink text-balance",
        className,
      )}
    >
      {children}
    </Tag>
  );
}
