import { notFound } from "next/navigation";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { Body, Eyebrow, Lead, Title } from "@/components/typography";
import { TextLink } from "@/components/ui/TextLink";
import { getPage } from "@/lib/content";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "מפגש",
  description: "[תיאור עמוד — משפט אחד]",
  path: "/meet",
});

export default async function MeetPage() {
  const page = await getPage("meet");
  if (!page) notFound();

  return (
    <Section size="large">
      <Container width="prose">
        <Eyebrow>מפגש</Eyebrow>
        <Title as="h1" className="mt-6">
          {page.title}
        </Title>
        <Lead className="mt-10">{page.intro}</Lead>
        <div className="mt-16 space-y-8">
          {page.body.map((paragraph, i) => (
            <Body key={i}>{paragraph}</Body>
          ))}
        </div>
        <TextLink href="/contact" className="mt-14">
          לתיאום מפגש
        </TextLink>
      </Container>
    </Section>
  );
}
