import { notFound } from "next/navigation";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { Body, Eyebrow, Lead, Title } from "@/components/typography";
import { getPage } from "@/lib/content";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "הסיפור שלי",
  description: "[תיאור עמוד — משפט אחד]",
  path: "/my-story",
});

export default async function MyStoryPage() {
  const page = await getPage("my-story");
  if (!page) notFound();

  return (
    <Section size="large">
      <Container width="prose">
        <Eyebrow>הסיפור שלי</Eyebrow>
        <Title as="h1" className="mt-6">
          {page.title}
        </Title>
        <Lead className="mt-10">{page.intro}</Lead>
        <div className="mt-16 space-y-8">
          {page.body.map((paragraph, i) => (
            <Body key={i}>{paragraph}</Body>
          ))}
        </div>
      </Container>
    </Section>
  );
}
