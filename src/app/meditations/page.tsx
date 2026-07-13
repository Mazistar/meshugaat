import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { Body, Caption, Eyebrow, Lead, Subtitle, Title } from "@/components/typography";
import { getMeditations } from "@/lib/content";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "מדיטציות",
  description: "[תיאור עמוד — משפט אחד]",
  path: "/meditations",
});

export default async function MeditationsPage() {
  const meditations = await getMeditations();

  return (
    <Section size="large">
      <Container width="prose">
        <Eyebrow>מדיטציות</Eyebrow>
        <Title as="h1" className="mt-6">
          [כותרת עמוד המדיטציות]
        </Title>
        <Lead className="mt-10">[פסקת פתיחה — על התרגול]</Lead>

        <ul className="mt-20 space-y-16">
          {meditations.map((meditation) => (
            <li key={meditation.slug} className="border-t border-line pt-10">
              <Caption>{meditation.duration}</Caption>
              <Subtitle className="mt-3">{meditation.title}</Subtitle>
              <Body className="mt-4">{meditation.description}</Body>
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
