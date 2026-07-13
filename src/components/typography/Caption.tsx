import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Caption — metadata, dates, image captions.
 */
export function Caption({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <p className={cn("text-caption tracking-wide text-ink-faint", className)}>
      {children}
    </p>
  );
}
