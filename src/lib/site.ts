/**
 * Central site configuration.
 * Single source of truth for identity, navigation and URLs.
 */

export const siteConfig = {
  /** Placeholder — replace with the final site name. */
  name: "משוגעת",
  /** Placeholder — replace with a one-line site description. */
  description: "[תיאור האתר — משפט אחד]",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  locale: "he_IL",
  direction: "rtl" as const,
} as const;

export type NavItem = {
  label: string;
  href: string;
};

export const navigation: NavItem[] = [
  { label: "בית", href: "/" },
  { label: "הסיפור שלי", href: "/my-story" },
  { label: "הספר", href: "/book" },
  { label: "מדיטציות", href: "/meditations" },
  { label: "מאמרים", href: "/essays" },
  { label: "מפגש", href: "/meet" },
  { label: "צרו קשר", href: "/contact" },
];
