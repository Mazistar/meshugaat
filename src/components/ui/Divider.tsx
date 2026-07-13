import { cn } from "@/lib/utils";

/**
 * Divider — a short centered hairline. Used sparingly;
 * whitespace does most of the separating.
 */
export function Divider({ className }: { className?: string }) {
  return (
    <hr
      className={cn("mx-auto w-12 border-0 border-t border-line", className)}
      aria-hidden="true"
    />
  );
}
