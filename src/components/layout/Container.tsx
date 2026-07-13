import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Container — horizontal rhythm.
 * `prose` (~42rem) for reading columns, `page` (~70rem) for full layouts.
 */
export function Container({
  children,
  width = "page",
  className,
}: {
  children: ReactNode;
  width?: "prose" | "page";
  className?: string;
}) {
  return (
    <div
      className={cn(
        "mx-auto w-full px-6 sm:px-10",
        width === "prose" ? "max-w-prose-col" : "max-w-page-col",
        className,
      )}
    >
      {children}
    </div>
  );
}
