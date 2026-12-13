import { readFileSync, readdirSync, statSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

// Website-quality batch: metadata wording, indexing decisions, landmarks,
// heading levels and the chapter "coming soon" dialog. Source-level checks;
// the built pages are checked again by src/build-checks/seo-structure.check.ts.

const ROOT = path.resolve(__dirname, "..", "..", "..");
const SRC = path.join(ROOT, "src");
const read = (...p: string[]) => readFileSync(path.join(SRC, ...p), "utf8");

function tsxFiles(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const p = path.join(dir, name);
    if (statSync(p).isDirectory()) return name === "__tests__" ? [] : tsxFiles(p);
    return name.endsWith(".tsx") ? [p] : [];
  });
}

describe("metadata wording", () => {
  it("drops 'Premium physics coaching' from the site description, social tags and manifest", async () => {
    const { metadata: root } = await import("@/app/layout");
    const manifest = (await import("@/app/manifest")).default();
    for (const text of [root.description, root.twitter?.description, root.openGraph?.description, manifest.description]) {
      expect(String(text)).not.toMatch(/premium|coaching/i);
    }
  }, 30_000);

  it("sets no site-wide og:url, so pages don't all share the homepage's", async () => {
    const { metadata: root } = await import("@/app/layout");
    expect(root.openGraph).toBeDefined();
    expect(root.openGraph && "url" in root.openGraph).toBe(false);
  }, 30_000);
});

describe("indexing (owner decisions AD-10/AD-20)", () => {
  it("keeps Blog and Videos noindex, followable", async () => {
    for (const page of ["blog", "videos"]) {
      const { metadata } = await import(`@/app/${page}/page`);
      expect(metadata.robots, page).toEqual({ index: false, follow: true });
    }
  });

  it("leaves Blog and Videos out of the sitemap", async () => {
    const urls = (await import("@/app/sitemap")).default().map((e) => e.url);
    expect(urls).not.toContain("https://ajaysahuphysics.com/blog/");
    expect(urls).not.toContain("https://ajaysahuphysics.com/videos/");
    expect(urls).toContain("https://ajaysahuphysics.com/");
  });
});

describe("educational hub indexing (conservative rule, lib/indexing.ts)", () => {
  const HUBS = ["notes", "formula-sheet", "dpp", "pyq", "class-11", "class-12", "jee", "neet"] as const;

  it("covers every educational hub, each with a recorded reason", async () => {
    const { HUB_INDEXING } = await import("@/lib/indexing");
    expect(Object.keys(HUB_INDEXING).sort()).toEqual([...HUBS].sort());
    for (const h of HUBS) expect(HUB_INDEXING[h].reason.length, h).toBeGreaterThan(20);
  });

  it("keeps every hub noindex while all legacy content is withheld", async () => {
    const { HUB_INDEXING } = await import("@/lib/indexing");
    const { LEGACY_CONTENT_SOURCES, isLegacyContentPublic } = await import("@/lib/content-policy/publication");
    if (LEGACY_CONTENT_SOURCES.every((s) => !isLegacyContentPublic(s))) {
      for (const h of HUBS) expect(HUB_INDEXING[h].indexable, `${h} has no public material to index`).toBe(false);
    }
  });

  it("applies the hub decision on each hub page", async () => {
    const { hubRobots } = await import("@/lib/indexing");
    for (const h of HUBS) {
      expect(read("app", h, "page.tsx"), h).toMatch(new RegExp(`robots: hubRobots\\("${h}"\\)`));
      expect(hubRobots(h), h).toEqual({ index: false, follow: true });
    }
  });

  it("lists only the indexable static pages in the sitemap's static part", async () => {
    const { sitemapStaticPaths } = await import("@/lib/indexing");
    expect(sitemapStaticPaths()).toEqual(["", "about", "contact"]);
    const urls = (await import("@/app/sitemap")).default().map((e) => e.url);
    for (const h of HUBS) expect(urls, h).not.toContain(`https://ajaysahuphysics.com/${h}/`);
  });
});

describe("landmarks and headings", () => {
  it("has one <main> landmark: the root layout's, and no page nests another", () => {
    const withMain = tsxFiles(path.join(SRC, "app"))
      .filter((f) => /<main\b/.test(readFileSync(f, "utf8")))
      .map((f) => path.relative(ROOT, f).replace(/\\/g, "/"));
    expect(withMain).toEqual(["src/app/layout.tsx"]);
  });

  it("uses h2 for the footer's column headings, so pages don't skip from h1 to h3", () => {
    const footer = read("components", "Footer.tsx");
    expect(footer).not.toMatch(/<h[3-6]\b/);
    expect(footer.match(/<h2\b/g)?.length).toBe(3);
  });
});

describe("chapter 'coming soon' dialog (ChapterGrid)", () => {
  const grid = read("components", "ChapterGrid.tsx");

  it("is a native modal <dialog> with an accessible name", () => {
    expect(grid).toMatch(/<dialog\b/);
    expect(grid).toMatch(/\.showModal\(\)/);
    expect(grid).toMatch(/aria-labelledby=\{titleId\}/);
    expect(grid).toMatch(/<h2 id=\{titleId\}/);
    // No hand-rolled overlay that keeps focus on the page behind it.
    expect(grid).not.toMatch(/role="dialog"/);
  });

  it("closes through the dialog (so Escape, Close and backdrop all behave the same) and returns focus", () => {
    expect(grid).toMatch(/const close = \(\) => dialogRef\.current\?\.close\(\);/);
    expect(grid).toMatch(/onClick=\{close\}/);
    expect(grid).toMatch(/onClose=\{\(\) => \{\s*setSelected\(null\);\s*openerRef\.current\?\.focus\(\);/);
    expect(grid).toMatch(/openerRef\.current = e\.currentTarget;/);
  });
});
