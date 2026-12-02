import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { Body, Caption, Eyebrow, Lead, Subtitle, Title } from "@/components/typography";
import { getEssays } from "@/lib/content";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "מאמרים",
  description: "כתיבה אישית על גוף, עונג, תשוקה והדרך חזרה אל עצמנו.",
  path: "/essays",
});

function formatDate(iso: string): string {
  return new Intl.DateTimeFormat("he-IL", { dateStyle: "long" }).format(
    new Date(iso),
  );
}

export default async function EssaysPage() {
  const essays = await getEssays();

  return (
    <Section size="large">
      <Container width="prose">
        <Eyebrow>מאמרים</Eyebrow>
        <Title as="h1" className="mt-6">
          מילים שחוזרות אל הגוף
        </Title>
        <Lead className="mt-10">
          על עונג, תשוקה, גבולות וכל המקומות שבהם אנחנו לומדות להקשיב לעצמנו מחדש.
        </Lead>

        <ul className="mt-20 space-y-16">
          {essays.map((essay) => (
            <li key={essay.slug} className="border-t border-line pt-10">
              <Caption>{formatDate(essay.date)}</Caption>
              <Subtitle className="mt-3">
                <Link
                  href={`/essays/${essay.slug}`}
                  className="transition-colors duration-300 hover:text-accent-hover"
                >
                  {essay.title}
                </Link>
              </Subtitle>
              <Body className="mt-4">{essay.excerpt}</Body>
              <Link
                href={`/essays/${essay.slug}`}
                className="mt-6 inline-block border-b border-ink-soft pb-1 text-body text-ink-soft transition-colors duration-300 hover:border-accent-hover hover:text-accent-hover"
              >
                לקריאת המאמר
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
