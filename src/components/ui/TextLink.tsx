import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * TextLink — a soft, rounded call to action.
 */
export function TextLink({
  href,
  children,
  className,
}: {
  href: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={cn(
        "inline-flex min-h-12 items-center justify-center rounded-[var(--radius-card)] border border-line bg-accent px-7 py-3 text-body font-medium text-paper shadow-soft transition-colors duration-300 hover:bg-accent-hover focus-visible:bg-accent-hover",
        className,
      )}
    >
      {children}
    </Link>
  );
}
