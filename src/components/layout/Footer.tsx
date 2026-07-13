import Link from "next/link";
import { navigation, siteConfig } from "@/lib/site";
import { Container } from "@/components/layout/Container";

/**
 * Footer — minimal colophon.
 */
export function Footer() {
  return (
    <footer className="mt-section border-t border-line py-14">
      <Container>
        <div className="flex flex-wrap items-baseline justify-between gap-6">
          <p className="font-serif text-ink">{siteConfig.name}</p>

          <nav aria-label="ניווט תחתון">
            <ul className="flex flex-wrap gap-x-6 gap-y-2">
              {navigation.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-caption text-ink-faint transition-colors duration-300 hover:text-ink"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <p className="mt-10 text-caption text-ink-faint">
          © {new Date().getFullYear()} {siteConfig.name}. כל הזכויות שמורות.
        </p>
      </Container>
    </footer>
  );
}
