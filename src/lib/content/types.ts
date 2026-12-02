/**
 * Content model — mirrors the future CMS schema.
 * When a CMS is connected, these types stay; only the data source changes.
 */

export type PageContent = {
  slug: string;
  title: string;
  intro: string;
  /** Plain paragraphs for now; will become rich text from the CMS. */
  body: string[];
};

export type Essay = {
  slug: string;
  title: string;
  excerpt: string;
  date: string; // ISO 8601
  body: EssayBlock[];
};

export type EssayBlock =
  | { type: "heading"; text: string }
  | { type: "paragraph"; text: string }
  | { type: "standalone"; text: string };

export type Meditation = {
  slug: string;
  title: string;
  description: string;
  duration: string;
};
