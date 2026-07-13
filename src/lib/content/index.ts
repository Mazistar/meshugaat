import type { Essay, Meditation, PageContent } from "./types";
import { essays, meditations, pages } from "./placeholder-data";

/**
 * Content API — the single seam between the site and its content source.
 *
 * Every page fetches through these async functions. Today they return
 * local placeholder data; to integrate a CMS, replace the bodies with
 * fetch calls (and delete `placeholder-data.ts`). Nothing else changes.
 */

export async function getPage(slug: string): Promise<PageContent | null> {
  return pages[slug] ?? null;
}

export async function getEssays(): Promise<Essay[]> {
  return essays;
}

export async function getMeditations(): Promise<Meditation[]> {
  return meditations;
}

export type { Essay, Meditation, PageContent };
