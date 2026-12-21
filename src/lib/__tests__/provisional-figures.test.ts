import { existsSync } from "node:fs";
import path from "node:path";
import { Fragment, createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { REBUILT_PACKAGES } from "@/lib/content-v2/rebuilt-packages";
import { figureCaption } from "@/lib/content-v2/chapter-view";
import { resourceRegistry } from "@/lib/resource-registry";

// ─────────────────────────────────────────────────────────────────
// Diagrams of the provisional (beta) chapters: every declared figure is
// shipped from public/ and rendered on the notes page with its alt text.
// ─────────────────────────────────────────────────────────────────

const PUBLIC = path.resolve(__dirname, "..", "..", "..", "public");
const figures = Object.values(REBUILT_PACKAGES).flatMap((pkg) =>
  pkg.notes.flatMap((n) => (n.figures ?? []).map((f) => ({ slug: pkg.slug, ...f })))
);

describe("provisional chapter figures", () => {
  it("the packages declare figures", () => {
    expect(figures.length).toBeGreaterThan(100);
  });

  it("every figure file exists under public/ at its served path", () => {
    const missing = figures.filter((f) => !f.src.startsWith("/content/") || !existsSync(path.join(PUBLIC, f.src)));
    expect(missing.map((f) => f.src)).toEqual([]);
  });

  it("every figure has real alt text", () => {
    expect(figures.filter((f) => f.alt.trim().length < 20).map((f) => f.id)).toEqual([]);
  });

  it("each notes page renders all of its chapter's figures with alt text and numbered captions", () => {
    for (const slug of new Set(figures.map((f) => f.slug))) {
      const html = renderToStaticMarkup(createElement(Fragment, null, resourceRegistry.notes.render(slug)));
      const own = figures.filter((f) => f.slug === slug);
      expect((html.match(/<img /g) ?? []).length, slug).toBe(own.length);
      for (const f of own) expect(html, `${slug} ${f.id}`).toContain(`src="${f.src}"`);
      expect(html, slug).toContain("Fig. 1");
    }
  });

  it("captions come from the figure ID", () => {
    expect(figureCaption("fig-d01-wave-snapshot")).toBe("Wave snapshot");
    expect(figureCaption("fig-x")).toBe("X");
  });
});
