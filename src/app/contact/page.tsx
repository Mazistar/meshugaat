import { notFound } from "next/navigation";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { Caption, Eyebrow, Lead, Title } from "@/components/typography";
import { getPage } from "@/lib/content";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "צרו קשר",
  description: "[תיאור עמוד — משפט אחד]",
  path: "/contact",
});

export default async function ContactPage() {
  const page = await getPage("contact");
  if (!page) notFound();

  return (
    <Section size="large">
      <Container width="prose">
        <Eyebrow>צרו קשר</Eyebrow>
        <Title as="h1" className="mt-6">
          {page.title}
        </Title>
        <Lead className="mt-10">{page.intro}</Lead>

        <div className="mt-20 space-y-10">
          <div>
            <Caption>דוא״ל</Caption>
            <a
              href="mailto:hello@example.com"
              className="mt-2 inline-block border-b border-ink pb-1 text-lead text-ink transition-opacity duration-300 hover:opacity-60"
              dir="ltr"
            >
              hello@example.com
            </a>
          </div>

          <div>
            <Caption>רשתות</Caption>
            <p className="mt-2 text-body text-ink-soft">
              [קישורים לרשתות חברתיות — placeholder]
            </p>
          </div>
        </div>
      </Container>
    </Section>
  );
}
