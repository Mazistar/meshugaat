import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Lead — opening paragraph. Slightly larger, softer than body text.
 */
export function Lead({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <p className={cn("text-lead text-ink-soft text-pretty", className)}>{children}</p>
  );
}
