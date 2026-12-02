import Image from "next/image";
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
      <Container>
        <div className="grid items-start gap-14 md:grid-cols-[0.8fr_1.2fr] md:gap-24">
          <div className="mx-auto w-full max-w-sm overflow-hidden rounded-[var(--radius-card)] shadow-soft md:sticky md:top-10">
            <Image
              src="/images/meshugaat-book-cover.png"
              alt="כריכת הספר משוגעת מאת מזל טוב סולומון"
              width={641}
              height={910}
              className="h-auto w-full"
              priority
              sizes="(min-width: 768px) 32vw, 80vw"
            />
          </div>

          <div className="rounded-[var(--radius-card)] border border-line bg-surface p-8 shadow-soft sm:p-12">
            <Eyebrow>הספר</Eyebrow>
            <Title as="h1" className="mt-6">
              {page.title}
            </Title>
            <Lead className="mt-8">{page.intro}</Lead>

            <div className="mt-12 space-y-8">
              {page.body.map((paragraph, i) => (
                <Body key={i}>{paragraph}</Body>
              ))}
            </div>

            <TextLink href="/contact" className="mt-12">
              לפרטים ורכישה
            </TextLink>
          </div>
        </div>
      </Container>
    </Section>
  );
}
