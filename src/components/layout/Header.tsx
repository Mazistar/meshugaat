import Link from "next/link";
import { navigation, siteConfig } from "@/lib/site";
import { Container } from "@/components/layout/Container";

/**
 * Header — a quiet masthead. Wordmark on one side, navigation on the other.
 */
export function Header() {
  return (
    <header className="py-8">
      <Container>
        <div className="flex flex-wrap items-baseline justify-between gap-6">
          <Link
            href="/"
            className="font-serif text-xl tracking-tight text-ink transition-opacity duration-300 hover:opacity-60"
          >
            {siteConfig.name}
          </Link>

          <nav aria-label="ניווט ראשי">
            <ul className="flex flex-wrap items-baseline gap-x-7 gap-y-2">
              {navigation
                .filter((item) => item.href !== "/")
                .map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-caption tracking-wide text-ink-soft transition-colors duration-300 hover:text-ink"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
            </ul>
          </nav>
        </div>
      </Container>
    </header>
  );
}
