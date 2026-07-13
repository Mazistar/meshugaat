import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Body — the default paragraph voice.
 */
export function Body({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return <p className={cn("text-body text-ink-soft", className)}>{children}</p>;
}
