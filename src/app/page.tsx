import Image from "next/image";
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
        <Container>
          <div className="grid items-center gap-12 md:grid-cols-[0.9fr_1.1fr] md:gap-20">
            <div className="relative mx-auto w-full max-w-sm overflow-hidden rounded-[var(--radius-card)] shadow-soft md:mx-0">
              <Image
                src="/images/mazi-with-meshugaat.png"
                alt="מזל טוב סולומון מחזיקה את הספר משוגעת"
                width={1054}
                height={1492}
                className="h-auto w-full object-cover"
                sizes="(min-width: 768px) 36vw, 90vw"
              />
            </div>

            <div>
              <Eyebrow>הסיפור שלי</Eyebrow>
              <Title className="mt-6">[כותרת קצרה על הסיפור]</Title>
              <Body className="mt-6">[שתיים־שלוש שורות — טעימה מהסיפור, לא יותר]</Body>
              <TextLink href="/my-story" className="mt-10">
                לקריאת הסיפור
              </TextLink>
            </div>
          </div>
        </Container>
      </Section>

      {/* The book. */}
      <Section>
        <Container>
          <div className="grid items-center gap-12 overflow-hidden rounded-[var(--radius-card)] border border-line bg-surface p-8 shadow-soft sm:p-12 md:grid-cols-[1fr_0.72fr] md:gap-20 lg:p-16">
            <div>
              <Eyebrow>הספר</Eyebrow>
              <Title className="mt-6">משוגעת</Title>
              <Lead className="mt-6">
                סיפור על אישה שמתפרקת ובוחרת לאהוב את עצמה בחזרה.
              </Lead>
              <Body className="mt-6">
                דרך עולם חדש של אהבות, תשוקה ויחסים לא צפויים, היא חוזרת למקום
                שממנו התרחקה יותר מכול — אל הגוף שלה.
              </Body>
              <TextLink href="/book" className="mt-10">
                להכיר את הספר
              </TextLink>
            </div>

            <div className="mx-auto w-full max-w-[18rem] overflow-hidden rounded-[var(--radius-control)] shadow-soft md:order-first">
              <Image
                src="/images/meshugaat-book-cover.png"
                alt="כריכת הספר משוגעת מאת מזל טוב סולומון"
                width={641}
                height={910}
                className="h-auto w-full"
                sizes="(min-width: 768px) 24vw, 65vw"
              />
            </div>
          </div>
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
