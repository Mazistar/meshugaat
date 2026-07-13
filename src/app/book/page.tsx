import { notFound } from "next/navigation";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { Body, Eyebrow, Lead, Title } from "@/components/typography";
import { TextLink } from "@/components/ui/TextLink";
import { getPage } from "@/lib/content";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "הספר",
  description: "[תיאור עמוד — משפט אחד]",
  path: "/book",
});

export default async function BookPage() {
  const page = await getPage("book");
  if (!page) notFound();

  return (
    <Section size="large">
      <Container width="prose">
        <Eyebrow>הספר</Eyebrow>
        <Title as="h1" className="mt-6">
          {page.title}
        </Title>
        <Lead className="mt-10">{page.intro}</Lead>

        {/* Placeholder for the book cover — replace with next/image when assets exist. */}
        <div
          className="mt-16 aspect-[2/3] max-w-xs border border-line bg-surface"
          role="img"
          aria-label="[עטיפת הספר — placeholder]"
        />

        <div className="mt-16 space-y-8">
          {page.body.map((paragraph, i) => (
            <Body key={i}>{paragraph}</Body>
          ))}
        </div>

        <TextLink href="/contact" className="mt-14">
          [קישור רכישה — placeholder]
        </TextLink>
      </Container>
    </Section>
  );
}
