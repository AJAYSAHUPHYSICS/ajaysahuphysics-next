// ─────────────────────────────────────────────────────────────────
// Search-indexing decisions for the static pages (Project Atlas).
//
// Rule (owner instruction, 2026-12-13): keep an educational hub noindex
// while it mainly lists unavailable, coming-soon, draft or unreviewed
// resources. A hub becomes indexable only when it holds meaningful,
// accurate, reviewed public material. Do not index empty hubs to raise
// the indexed page count.
//
// Evidence at the time of the decision: every legacy content source is
// withheld (content-policy/publication.ts), so each hub shows only
// coming-soon chapters, and a browser check of every hub found 0 links to
// a public learning resource. While all legacy sources stay withheld, the
// guard test in __tests__/site-quality.test.ts keeps every hub noindex.
//
// Changing a hub to indexable is a release decision: update this table,
// the sitemap follows automatically, and the tests check the rest.
// ─────────────────────────────────────────────────────────────────

export type HubIndexing = { indexable: boolean; reason: string };

export const HUB_INDEXING = {
  notes: { indexable: false, reason: "Lists only coming-soon chapters: no reviewed notes are public yet." },
  "formula-sheet": { indexable: false, reason: "Lists only coming-soon chapters: no reviewed formula sheets are public yet." },
  dpp: { indexable: false, reason: "Lists only coming-soon chapters: no reviewed practice questions are public yet." },
  pyq: { indexable: false, reason: "No PYQ has been verified against an official paper and published yet." },
  "class-11": { indexable: false, reason: "Links only to chapter overviews, none of which has a public resource yet." },
  "class-12": { indexable: false, reason: "Links only to chapter overviews, none of which has a public resource yet." },
  jee: { indexable: false, reason: "Exam hub with no public JEE resources yet." },
  neet: { indexable: false, reason: "Exam hub with no public NEET resources yet." },
} as const satisfies Record<string, HubIndexing>;

export type Hub = keyof typeof HUB_INDEXING;

/** Robots metadata for a hub page: noindex (still followable) unless the hub is marked indexable. */
export function hubRobots(hub: Hub): { index: false; follow: true } | undefined {
  return HUB_INDEXING[hub].indexable ? undefined : { index: false, follow: true };
}

/** Non-hub static pages that are indexable. Blog and Videos stay noindex (AD-10/AD-20). */
export const INDEXABLE_STATIC_PAGES = ["", "about", "contact"] as const;

/** Static paths listed in the sitemap: the indexable static pages plus any hub marked indexable. */
export function sitemapStaticPaths(): string[] {
  const hubs = (Object.keys(HUB_INDEXING) as Hub[]).filter((h) => HUB_INDEXING[h].indexable);
  return [...INDEXABLE_STATIC_PAGES, ...hubs];
}
