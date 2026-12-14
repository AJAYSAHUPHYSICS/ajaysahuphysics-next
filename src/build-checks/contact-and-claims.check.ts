import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

// ─────────────────────────────────────────────────────────────────
// Post-build check (Stage 1, PR 1): the static export has email-only
// contact (owner decision AD-12), none of the figures, testimonials or
// service claims removed under AD-02 and none of the institute history
// removed under AD-03. Runs after `npm run build` (npm run test:build-output) and
// FAILS, rather than skipping, when there is no build to check.
// ─────────────────────────────────────────────────────────────────

const OUT = path.resolve(__dirname, "..", "..", process.env.ATLAS_OUT_DIR ?? "out");
const PUBLISHED_EMAIL = "ajaysahuphysics.team@gmail.com";

function files(ext: RegExp): string[] {
  return readdirSync(OUT, { recursive: true, encoding: "utf8" })
    .map((f) => path.join(OUT, f))
    .filter((f) => ext.test(f) && statSync(f).isFile());
}

const rel = (f: string) => path.relative(OUT, f).replace(/\\/g, "/");

describe("static export: email-only contact and no unsupported claims", () => {
  it("a production build exists to check", () => {
    expect(existsSync(path.join(OUT, "index.html")), `no build found in ${OUT}; run npm run build first`).toBe(true);
  });

  it("no page, payload or script links to WhatsApp or another messaging service", () => {
    // Any messaging link, in any output file.
    const messagingLink = /wa\.me\/|api\.whatsapp\.com|whatsapp:\/\/|web\.whatsapp|t\.me\/|sms:/i;
    const linkHits = files(/\.(html|txt|js|json)$/).filter((f) => messagingLink.test(readFileSync(f, "utf8"))).map(rel);
    expect(linkHits).toEqual([]);
    // The word itself in pages and RSC payloads. Framework JS is excluded here
    // because Next.js ships a crawler user-agent list that names "WhatsApp".
    const pageHits = files(/\.(html|txt)$/).filter((f) => /whatsapp/i.test(readFileSync(f, "utf8"))).map(rel);
    expect(pageHits).toEqual([]);
  });

  it("every email link goes to the published address with a subject and no body", () => {
    let links = 0;
    for (const f of files(/\.html$/)) {
      for (const m of readFileSync(f, "utf8").matchAll(/href="(mailto:[^"]*)"/g)) {
        links++;
        const href = m[1].replace(/&amp;/g, "&");
        expect(href.startsWith(`mailto:${PUBLISHED_EMAIL}?subject=`), `${rel(f)}: ${href}`).toBe(true);
        expect(href, `${rel(f)}: ${href}`).not.toMatch(/[?&](body|cc|bcc)=/);
      }
    }
    expect(links).toBeGreaterThan(0);
  });

  it("the footer links to the privacy notice on every page", () => {
    for (const page of ["", "about", "contact", "notes", "class-11/kinematics"]) {
      const html = readFileSync(path.join(OUT, page, "index.html"), "utf8");
      expect(html, `/${page}`).toMatch(/<footer[\s\S]*href="\/privacy\/"[\s\S]*<\/footer>/);
    }
  });

  it("the footer has no newsletter, sign-up form or input, and keeps its email link", () => {
    for (const page of ["", "about", "contact", "privacy", "class-11/kinematics"]) {
      const footer = readFileSync(path.join(OUT, page, "index.html"), "utf8").match(/<footer[\s\S]*?<\/footer>/)?.[0] ?? "";
      expect(footer, `/${page}: no footer`).not.toBe("");
      expect(footer, `/${page}`).not.toMatch(/<form|<input|<textarea|<select|newsletter|weekly email|subscribe/i);
      expect(footer, `/${page}`).toContain(`href="mailto:${PUBLISHED_EMAIL}?subject=Question%20for%20Ajay%20Sir"`);
    }
  });

  it("no page has a form, or an email or password field", () => {
    const hits = files(/\.html$/)
      .filter((f) => /<form\b|<input[^>]*type="(email|password)"/i.test(readFileSync(f, "utf8")))
      .map(rel);
    expect(hits).toEqual([]);
  });

  it("no page shows the removed figures, institute history, testimonials or service promises", () => {
    const removed = /5,?000\s*\+|students mentored|years of teaching experience|institutes taught at|physics wallah|\baakash\b|\bnarayana\b|stood in front of thousands|what students say|demo class|doubt support|ask a doubt/i;
    const hits = files(/\.html$/)
      .map((f) => [rel(f), readFileSync(f, "utf8").replace(/<script[\s\S]*?<\/script>/g, "").match(removed)?.[0]] as const)
      .filter(([, hit]) => hit);
    expect(hits).toEqual([]);
  });
});
