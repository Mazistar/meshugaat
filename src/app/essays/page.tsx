import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { Body, Caption, Eyebrow, Lead, Subtitle, Title } from "@/components/typography";
import { getEssays } from "@/lib/content";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "מאמרים",
  description: "[תיאור עמוד — משפט אחד]",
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
          [כותרת עמוד המאמרים]
        </Title>
        <Lead className="mt-10">[פסקת פתיחה — על הכתיבה]</Lead>

        <ul className="mt-20 space-y-16">
          {essays.map((essay) => (
            <li key={essay.slug} className="border-t border-line pt-10">
              <Caption>{formatDate(essay.date)}</Caption>
              <Subtitle className="mt-3">{essay.title}</Subtitle>
              <Body className="mt-4">{essay.excerpt}</Body>
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
