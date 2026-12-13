import { existsSync, readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

// ─────────────────────────────────────────────────────────────────
// Post-build check (website-quality batch): indexing, social URLs,
// metadata wording and landmarks in the static export. Runs after
// `npm run build` (npm run test:build-output) and FAILS, rather than
// skipping, when there is no build.
//
// Limitation: this reads the generated HTML only. Content that renders in
// the browser after load (dialogs, dashboards, client-only components) is
// covered by the source tests in src/lib/__tests__/site-quality.test.ts.
// ─────────────────────────────────────────────────────────────────

const OUT = path.resolve(__dirname, "..", "..", process.env.ATLAS_OUT_DIR ?? "out");
const SITE = "https://ajaysahuphysics.com";

type Page = { url: string; html: string };

function pages(): Page[] {
  return readdirSync(OUT, { recursive: true, encoding: "utf8" })
    .filter((f) => f.endsWith("index.html"))
    .map((f) => ({
      url: `${SITE}/${f.split(path.sep).join("/").replace(/index\.html$/, "")}`,
      html: readFileSync(path.join(OUT, f), "utf8"),
    }));
}

const attr = (html: string, re: RegExp) => re.exec(html)?.[1];
const robots = (html: string) => attr(html, /<meta name="robots" content="([^"]*)"/) ?? "";
const canonical = (html: string) => attr(html, /<link rel="canonical" href="([^"]*)"/);

describe("static export: indexing, social URLs, wording and landmarks", () => {
  it("a production build exists to check", () => {
    expect(existsSync(path.join(OUT, "index.html")), `no build found in ${OUT}; run npm run build first`).toBe(true);
  });

  it("every page has exactly one <main> landmark", () => {
    const bad = pages()
      .map((p) => [p.url, (p.html.replace(/<script[\s\S]*?<\/script>/g, "").match(/<main\b/g) ?? []).length] as const)
      .filter(([, n]) => n !== 1);
    expect(bad).toEqual([]);
  });

  it("no page's og:url points somewhere other than its own canonical", () => {
    const bad = pages()
      .map((p) => ({ url: p.url, og: attr(p.html, /<meta property="og:url" content="([^"]*)"/), canonical: canonical(p.html) }))
      .filter((p) => p.og !== undefined && p.og !== p.canonical);
    expect(bad).toEqual([]);
  });

  it("keeps Blog and Videos noindex (owner decisions AD-10/AD-20)", () => {
    for (const page of ["blog", "videos"]) {
      expect(robots(readFileSync(path.join(OUT, page, "index.html"), "utf8")), page).toMatch(/noindex/);
    }
  });

  it("lists exactly the indexable pages in the sitemap", () => {
    const sitemap = [...readFileSync(path.join(OUT, "sitemap.xml"), "utf8").matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]).sort();
    const indexable = pages()
      .filter((p) => !/noindex/.test(robots(p.html)) && !p.url.endsWith("/_not-found/") && !p.url.endsWith("/404/"))
      .map((p) => p.url)
      .sort();
    expect(sitemap).toEqual(indexable);
  });

  it("says 'Premium physics coaching' nowhere in page metadata or the manifest", () => {
    const meta = /<meta (?:name|property)="(?:description|og:description|twitter:description)" content="([^"]*)"/g;
    const bad = pages().flatMap((p) => [...p.html.matchAll(meta)].map((m) => m[1]).filter((c) => /premium/i.test(c)).map((c) => `${p.url}: ${c}`));
    expect(bad).toEqual([]);
    expect(readFileSync(path.join(OUT, "manifest.webmanifest"), "utf8")).not.toMatch(/premium/i);
  });
});
