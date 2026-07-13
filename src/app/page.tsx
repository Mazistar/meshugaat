import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { Display, Eyebrow, Lead, Title, Body, Quote } from "@/components/typography";
import { TextLink } from "@/components/ui/TextLink";
import { Divider } from "@/components/ui/Divider";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "בית",
  description: "[תיאור עמוד הבית — משפט אחד]",
  path: "/",
});

export default function HomePage() {
  return (
    <>
      {/* Hero — one sentence, surrounded by air. */}
      <Section size="large">
        <Container width="prose">
          <Eyebrow>[שורת פתיחה קצרה]</Eyebrow>
          <Display className="mt-8">[משפט מרכזי אחד — הלב של האתר]</Display>
          <Lead className="mt-10">
            [פסקת המשך — שתיים־שלוש שורות שמזמינות להישאר]
          </Lead>
        </Container>
      </Section>

      <Container>
        <Divider />
      </Container>

      {/* The story — a single doorway inward. */}
      <Section>
        <Container width="prose">
          <Eyebrow>הסיפור שלי</Eyebrow>
          <Title className="mt-6">[כותרת קצרה על הסיפור]</Title>
          <Body className="mt-6">[שתיים־שלוש שורות — טעימה מהסיפור, לא יותר]</Body>
          <TextLink href="/my-story" className="mt-10">
            לקריאת הסיפור
          </TextLink>
        </Container>
      </Section>

      {/* The book. */}
      <Section className="bg-surface">
        <Container width="prose">
          <Eyebrow>הספר</Eyebrow>
          <Title className="mt-6">[שם הספר]</Title>
          <Body className="mt-6">[שורה או שתיים על הספר]</Body>
          <TextLink href="/book" className="mt-10">
            אל הספר
          </TextLink>
        </Container>
      </Section>

      {/* A single breath — pull quote. */}
      <Section size="large">
        <Container width="prose">
          <Quote cite="[מקור]">[ציטוט קצר מתוך הכתיבה — משפט אחד]</Quote>
        </Container>
      </Section>

      {/* Practice + writing — two quiet doors. */}
      <Section>
        <Container>
          <div className="grid gap-y-20 md:grid-cols-2 md:gap-x-24">
            <div>
              <Eyebrow>מדיטציות</Eyebrow>
              <Title as="h3" className="mt-6">
                [כותרת קצרה]
              </Title>
              <Body className="mt-6">[שורה על תרגול והקשבה]</Body>
              <TextLink href="/meditations" className="mt-10">
                למדיטציות
              </TextLink>
            </div>
            <div>
              <Eyebrow>מאמרים</Eyebrow>
              <Title as="h3" className="mt-6">
                [כותרת קצרה]
              </Title>
              <Body className="mt-6">[שורה על הכתיבה]</Body>
              <TextLink href="/essays" className="mt-10">
                למאמרים
              </TextLink>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
