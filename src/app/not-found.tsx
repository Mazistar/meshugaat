import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { Lead, Title } from "@/components/typography";
import { TextLink } from "@/components/ui/TextLink";

export default function NotFound() {
  return (
    <Section size="large">
      <Container width="prose">
        <Title as="h1">העמוד לא נמצא</Title>
        <Lead className="mt-8">הדף שחיפשת אינו קיים או שהוסר.</Lead>
        <TextLink href="/" className="mt-12">
          חזרה לעמוד הבית
        </TextLink>
      </Container>
    </Section>
  );
}
