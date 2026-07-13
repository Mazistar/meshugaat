import type { Essay, Meditation, PageContent } from "./types";

/**
 * Placeholder content only — no real copy.
 * This entire file is deleted when a CMS is connected.
 */

export const pages: Record<string, PageContent> = {
  "my-story": {
    slug: "my-story",
    title: "[כותרת — הסיפור שלי]",
    intro: "[פסקת פתיחה — שתיים־שלוש שורות שמציגות את הסיפור]",
    body: [
      "[פסקה ראשונה — טקסט placeholder]",
      "[פסקה שנייה — טקסט placeholder]",
      "[פסקה שלישית — טקסט placeholder]",
    ],
  },
  book: {
    slug: "book",
    title: "[כותרת — הספר]",
    intro: "[פסקת פתיחה על הספר]",
    body: ["[על הספר — טקסט placeholder]", "[פרטי הוצאה / זמינות — placeholder]"],
  },
  meet: {
    slug: "meet",
    title: "[כותרת — מפגש]",
    intro: "[פסקת פתיחה — סוגי מפגשים / הרצאות / סדנאות]",
    body: ["[פירוט מפגשים — placeholder]"],
  },
  contact: {
    slug: "contact",
    title: "[כותרת — צרו קשר]",
    intro: "[משפט הזמנה ליצירת קשר]",
    body: [],
  },
};

export const essays: Essay[] = [
  {
    slug: "essay-1",
    title: "[כותרת מאמר ראשון]",
    excerpt: "[תקציר קצר — שורה או שתיים]",
    date: "2026-01-01",
  },
  {
    slug: "essay-2",
    title: "[כותרת מאמר שני]",
    excerpt: "[תקציר קצר — שורה או שתיים]",
    date: "2026-02-01",
  },
  {
    slug: "essay-3",
    title: "[כותרת מאמר שלישי]",
    excerpt: "[תקציר קצר — שורה או שתיים]",
    date: "2026-03-01",
  },
];

export const meditations: Meditation[] = [
  {
    slug: "meditation-1",
    title: "[שם מדיטציה ראשונה]",
    description: "[תיאור קצר]",
    duration: "[משך]",
  },
  {
    slug: "meditation-2",
    title: "[שם מדיטציה שנייה]",
    description: "[תיאור קצר]",
    duration: "[משך]",
  },
];
