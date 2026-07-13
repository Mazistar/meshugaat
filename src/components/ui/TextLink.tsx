import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * TextLink — the site's only call-to-action style.
 * No buttons: a quiet underlined link, in the spirit of Aesop.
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
        "inline-block border-b border-ink pb-1 text-body text-ink transition-opacity duration-300 hover:opacity-60",
        className,
      )}
    >
      {children}
    </Link>
  );
}
