import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

// The draft privacy notice must describe what the site actually does
// (legal review F12, question L-16). These checks fail when the code starts
// sending a new analytics event that the notice doesn't mention, or when the
// notice stops being a clearly labelled, unindexed draft.
const ROOT = path.resolve(__dirname, "..", "..", "..");
const notice = readFileSync(path.join(ROOT, "src", "app", "privacy", "page.tsx"), "utf8");
const text = notice.replace(/&apos;/g, "'");

function sourceFiles(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const p = path.join(dir, name);
    if (statSync(p).isDirectory()) return name === "__tests__" ? [] : sourceFiles(p);
    return /\.tsx?$/.test(name) ? [p] : [];
  });
}

// Every GA4 event the code sends, and the notice wording that discloses it.
const DISCLOSED: Record<string, RegExp> = {
  page_view: /the pages you visit/,
  search: /which chapter a search led to[\s\S]*never the words you typed/,
  select_content: /clicks on resource links/,
};

describe("privacy notice matches the site's behaviour", () => {
  it("names every analytics event the code sends", () => {
    const sent = new Set<string>();
    for (const f of sourceFiles(path.join(ROOT, "src"))) {
      for (const m of readFileSync(f, "utf8").matchAll(/trackEvent\(\s*["']([a-z_]+)["']/g)) sent.add(m[1]);
    }
    expect(sent.size).toBeGreaterThan(0);
    for (const event of sent) {
      expect(DISCLOSED[event], `analytics event "${event}" is sent but not described in /privacy`).toBeDefined();
      expect(text, `/privacy doesn't describe the "${event}" event`).toMatch(DISCLOSED[event]);
    }
  });

  it("says the typed search words and saved progress are never sent to analytics", () => {
    expect(text).toMatch(/never the words you typed/);
    expect(text).toMatch(/don't send it your saved progress or your email address/);
  });

  it("doesn't present the list of analytics data as complete (GA4 also collects technical data itself)", () => {
    expect(text).toMatch(/The site sends it the pages you visit/);
    expect(text).toMatch(/That isn't everything Google Analytics receives\. Like most analytics tools, it also collects some technical information automatically when a page loads, such as your browser and device type and your approximate location\./);
    expect(text).toMatch(/Exactly what it collects, and how long it keeps it, are among the points still being confirmed below\./);
    // No unverified claims about GA4's IP handling or optional settings.
    expect(text).not.toMatch(/IP address(es)? (is|are) (not )?(stored|anonymi[sz]ed)|enhanced measurement is (on|off|enabled|disabled)/i);
  });

  it("describes the search event's length band, which lib/search-analytics.ts sends", () => {
    expect(readFileSync(path.join(ROOT, "src", "lib", "search-analytics.ts"), "utf8")).toMatch(/query_length_bucket/);
    expect(text).toMatch(/a rough length band for the search/);
  });

  it("matches the analytics set-up: nothing recorded on /auth/ pages (public/ga-init.js)", () => {
    expect(readFileSync(path.join(ROOT, "public", "ga-init.js"), "utf8")).toMatch(/if \(!\/\(\^\|\\\/\)auth\\\/\/\.test\(window\.location\.pathname\)\)/);
    expect(text).toMatch(/On the sign-in pages \(addresses starting with \/auth\/\) the analytics script loads but isn't set up, so it records nothing there\./);
  });

  it("describes contact as email links only, with no form, and no messaging app (AD-12)", () => {
    expect(text).not.toMatch(/whatsapp/i);
    expect(text).toMatch(/The site has no contact form and doesn't collect your name, class or exam\./);
    expect(text).toMatch(/Contact is by email only: the email buttons and links open your own email app/);
    expect(text).toMatch(/Nothing is sent until you send the email yourself, and the website doesn't receive or store what you write\./);
    expect(text).toMatch(/\{siteConfig\.email\}/);
  });

  it("says there is no newsletter or sign-up, and that study-tool input stays in the browser", () => {
    expect(existsSync(path.join(ROOT, "src", "components", "NewsletterSignup.tsx"))).toBe(false);
    expect(text).toMatch(/There is no newsletter, mailing list or sign-up form, and the site doesn't ask for your email address\./);
    expect(text).toMatch(/What you type or choose in the study tools \(search, filters, your chapter checklist, mistake notes, goals and revision\) is saved only in your browser, as described above; analytics receives only what the Analytics section lists\./);
    expect(text).not.toMatch(/weekly email|subscribe/i);
    // The notice must not claim a closed list of inputs: the study tools also
    // have filters, mistake notes and revision controls (PR 1 review).
    expect(text).not.toMatch(/The only things you can type or tick/);
  });

  it("names study tools that really have inputs, and those tools make no network calls", () => {
    const tools: [string, string[], RegExp][] = [
      ["mistake notes", ["components", "AddMistakeButton.tsx"], /<textarea/],
      ["mistake notes", ["app", "dashboard", "mistakes", "MistakesClient.tsx"], /<textarea/],
      ["filters", ["app", "dashboard", "bookmarks", "BookmarksClient.tsx"], /<select/],
      ["revision", ["app", "dashboard", "revision", "RevisionClient.tsx"], /<select/],
      ["chapter checklist", ["components", "ChapterChecklist.tsx"], /type="checkbox"/],
      ["search", ["components", "GlobalSearch.tsx"], /type="text"/],
    ];
    for (const [label, parts, input] of tools) {
      const src = readFileSync(path.join(ROOT, "src", ...parts), "utf8");
      expect(src, `${parts.join("/")} (${label})`).toMatch(input);
      expect(src, `${parts.join("/")} must not send what's typed anywhere`).not.toMatch(/fetch\(|XMLHttpRequest|sendBeacon|loadSupabase|@\/lib\/supabase/);
      expect(text).toContain(label);
    }
  });

  it("says accounts aren't offered today (ACCOUNTS_UI_ENABLED is false)", () => {
    expect(readFileSync(path.join(ROOT, "src", "lib", "auth", "accounts-ui.ts"), "utf8")).toMatch(/export const ACCOUNTS_UI_ENABLED = false as const;/);
    expect(text).toMatch(/Creating an account isn't offered on the site at the moment\./);
  });

  it("names the host and the external links, and leaves unverified details as open points for legal review", () => {
    expect(text).toMatch(/hosted on GitHub Pages/);
    expect(text).toMatch(/links to Instagram and LinkedIn/);
    expect(text).toMatch(/Points still being confirmed/);
    for (const point of [
      /Which cookies or identifiers Google Analytics sets, and which of its optional measurement features are switched on\./,
      /How long Google Analytics keeps the data, and where it is processed\./,
      /What GitHub Pages records when it serves the site, and for how long\./,
      /How long emails sent to our address are kept, and who can read them\./,
      /What applies when you follow the links to Instagram or LinkedIn\./,
      /Who is responsible for your data, and the contact details for privacy questions\./,
      /Whether any additional consent is needed for visitors who are minors\./,
    ]) {
      expect(text).toMatch(point);
    }
    // No invented answers: no retention period, legal basis or transfer
    // arrangement is stated anywhere in the notice.
    expect(text).not.toMatch(/\b\d+\s*(days?|months?|years?)\b(?! activity)/i);
    expect(text).not.toMatch(/legitimate interest|standard contractual clauses|adequacy decision|we are compliant|complies with/i);
  });

  it("doesn't claim account deletion from the account page, and points to the contact page", () => {
    expect(text).not.toMatch(/Delete your account from your account page/);
    expect(text).toMatch(/To delete your account, ask us through the/);
  });

  it("describes cloud copies as the product builds them: verified email and consent, no parental step (decision P)", () => {
    expect(text).not.toMatch(/parent or guardian/);
    expect(text).not.toMatch(/under 18/i);
    expect(text).toMatch(/it will need a verified email address and your consent\./);
    expect(text).toMatch(/These would never be copied: activity history, searches, reading position and recently viewed pages/);
  });

  it("says what a withdrawal does, as the product builds it: uploads stop, the cloud copy is deleted, the browser keeps its progress (decision J)", () => {
    // The same six categories withdraw_cloud_copies() deletes (lib/account/cloud-withdrawal.ts).
    expect(text).toMatch(/It would hold your bookmarks, chapter checklist, revision rounds, mistakes, goals and study streak\./);
    expect(text).toMatch(/You could withdraw your consent at any time: uploads would stop and the copy stored with your account would be deleted, while the progress saved in your browser stays there\./);
    expect(text).toMatch(/A dated record of your consent choices is kept\./);
  });

  it("stays a clearly labelled draft and is not indexed (owner decision F13)", () => {
    expect(text).toMatch(/Draft notice, pending legal review/);
    expect(text).toMatch(/title: "Privacy notice \(draft\)"/);
    expect(text).toMatch(/robots: \{ index: false/);
    expect(readFileSync(path.join(ROOT, "src", "app", "sitemap.ts"), "utf8")).not.toMatch(/privacy/);
  });
});
