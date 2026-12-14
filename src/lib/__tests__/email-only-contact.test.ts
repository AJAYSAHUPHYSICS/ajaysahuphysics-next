import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { siteConfig, contactEmailLink, footerSiteLinks } from "@/lib/site-config";

// Stage 1, PR 1: owner decision AD-12 (email-only contact), AD-02 (claims
// and testimonials) and AD-03 (institute references). Source-level checks; the built pages are checked again by
// src/build-checks/contact-and-claims.check.ts.

const ROOT = path.resolve(__dirname, "..", "..", "..");
const SRC = path.join(ROOT, "src");
const PUBLISHED_EMAIL = "ajaysahuphysics.team@gmail.com";

function files(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const p = path.join(dir, name);
    // Test and build-check code names the forbidden patterns itself.
    if (statSync(p).isDirectory()) return name === "__tests__" || name === "build-checks" ? [] : files(p);
    return /\.(tsx?|mjs|js)$/.test(name) ? [p] : [];
  });
}

const sourceFiles = files(SRC);
const read = (p: string) => readFileSync(p, "utf8");
const rel = (p: string) => path.relative(ROOT, p).replace(/\\/g, "/");

/** Site pages and components: the code that renders what a visitor sees. */
const publicFacing = [...files(path.join(SRC, "app")), ...files(path.join(SRC, "components"))];

describe("email-only contact (AD-12)", () => {
  it("has no WhatsApp link, component, config or wording anywhere in the site code", () => {
    const hits = sourceFiles.filter((f) => /wa\.me|whatsapp/i.test(read(f))).map(rel);
    expect(hits).toEqual([]);
    for (const gone of ["WhatsAppButton.tsx", "LeadCaptureForm.tsx", "ComingSoonTab.tsx"]) {
      expect(existsSync(path.join(SRC, "components", gone)), `${gone} should be deleted`).toBe(false);
    }
    expect(Object.keys(siteConfig)).not.toContain("whatsappNumber");
    expect(read(path.join(ROOT, "public", "ga-init.js"))).not.toMatch(/whatsapp/i);
  });

  it("emits no whatsapp_click analytics event", () => {
    const events = new Set<string>();
    for (const f of sourceFiles) {
      for (const m of read(f).matchAll(/trackEvent\(\s*["']([a-z_]+)["']/g)) events.add(m[1]);
    }
    expect(events.has("whatsapp_click")).toBe(false);
    // The events that remain are exactly the three the privacy notice describes.
    expect([...events].sort()).toEqual(["page_view", "search", "select_content"]);
  });

  it("sends no student details to a messaging service, and has no contact or lead form", () => {
    const messaging = /wa\.me|api\.whatsapp|t\.me\/|telegram|sms:|signal\.me/i;
    expect(sourceFiles.filter((f) => messaging.test(read(f))).map(rel)).toEqual([]);
    // No window.open() to an external site, and no form that composes a message.
    expect(sourceFiles.filter((f) => /window\.open\(/.test(read(f))).map(rel)).toEqual([]);
    for (const page of ["page.tsx", "contact/page.tsx", "about/page.tsx"]) {
      expect(read(path.join(SRC, "app", page)), page).not.toMatch(/<form|<input|<select|<textarea/);
    }
  });

  it("builds email links to the published address with a prefilled subject and no body", () => {
    expect(siteConfig.email).toBe(PUBLISHED_EMAIL);
    expect(contactEmailLink("Question for Ajay Sir")).toBe(`mailto:${PUBLISHED_EMAIL}?subject=Question%20for%20Ajay%20Sir`);
    const link = contactEmailLink("JEE physics question");
    expect(link).not.toMatch(/[?&](body|cc|bcc)=/);
    // The helper takes a subject only, so a caller can't add personal details to a body.
    expect(contactEmailLink.length).toBe(1);
  });

  it("gives every email link in the site a subject, through contactEmailLink or EmailButton", () => {
    // No hand-written mailto: links outside the helper (they'd have no subject).
    const handWritten = sourceFiles
      .filter((f) => !f.endsWith(path.join("lib", "site-config.ts")))
      .filter((f) => /mailto:/.test(read(f)))
      .map(rel);
    expect(handWritten).toEqual([]);
    // Every EmailButton passes a non-empty, generic subject.
    const subjects: string[] = [];
    for (const f of publicFacing) {
      for (const m of read(f).matchAll(/<EmailButton\b([^>]*)>/g)) {
        const s = m[1].match(/subject="([^"]+)"/);
        expect(s, `${rel(f)}: EmailButton without a subject`).not.toBeNull();
        subjects.push(s![1]);
      }
      for (const m of read(f).matchAll(/contactEmailLink\(\s*"([^"]*)"\s*\)/g)) subjects.push(m[1]);
    }
    expect(subjects.length).toBeGreaterThan(0);
    for (const s of subjects) {
      expect(s.trim().length).toBeGreaterThan(0);
      // Subjects never interpolate a name, class or exam the visitor typed.
      expect(s).not.toMatch(/\$\{|my name is|My class/i);
    }
  });

  it("links to the privacy notice from the footer", () => {
    expect(footerSiteLinks).toContainEqual({ label: "Privacy notice", href: "/privacy" });
    expect(read(path.join(SRC, "components", "Footer.tsx"))).toMatch(/footerSiteLinks\.map/);
  });
});

describe("no newsletter or email collection in the footer (PR 1)", () => {
  const footer = read(path.join(SRC, "components", "Footer.tsx"));

  it("renders no newsletter, sign-up form or input in the footer", () => {
    expect(existsSync(path.join(SRC, "components", "NewsletterSignup.tsx")), "NewsletterSignup.tsx should be deleted").toBe(false);
    expect(footer).not.toMatch(/Newsletter/i);
    expect(footer).not.toMatch(/<form|<input|<textarea|<select|onSubmit|type="email"/);
    expect(footer).not.toMatch(/weekly email|coming soon|subscribe/i);
  });

  it("adds no newsletter service, sign-up endpoint or email-collection call anywhere in the site code", () => {
    const service = /mailchimp|list-manage\.com|brevo|sendinblue|convertkit|buttondown|substack|mailerlite|beehiiv|NEWSLETTER_READY/i;
    expect(sourceFiles.filter((f) => service.test(read(f))).map(rel)).toEqual([]);
    // The account code is the Supabase account feature, which isn't offered:
    // ACCOUNTS_UI_ENABLED is false, so AuthButton never opens AuthModal, and the
    // account pages are noindex and unlinked. It has a sign-in email field and
    // an account deletion call; it is out of scope here, so exactly these
    // files are excluded below (listed by name, so a new file is never
    // excluded by accident). The build check confirms no built page has a
    // form or an email field.
    const ACCOUNT_FILES = [
      "src/app/account/AccountClient.tsx",
      "src/app/account/page.tsx",
      "src/app/auth/callback/CallbackClient.tsx",
      "src/app/auth/callback/page.tsx",
      "src/app/auth/reset-password/ResetClient.tsx",
      "src/app/auth/reset-password/page.tsx",
      "src/components/AuthModal.tsx",
      "src/components/AuthButton.tsx",
    ];
    for (const f of ACCOUNT_FILES) expect(existsSync(path.join(ROOT, f)), `${f} no longer exists: update ACCOUNT_FILES`).toBe(true);
    const outsideAccounts = publicFacing.filter((f) => !ACCOUNT_FILES.includes(rel(f)));
    // No form actions or POST calls anywhere else in pages and components.
    expect(outsideAccounts.filter((f) => /<form\b[^>]*action=|method:\s*["']POST["']/i.test(read(f))).map(rel)).toEqual([]);
    // No email field anywhere else.
    expect(outsideAccounts.filter((f) => /type="email"/.test(read(f))).map(rel)).toEqual([]);
    expect(read(path.join(SRC, "lib", "auth", "accounts-ui.ts"))).toMatch(/export const ACCOUNTS_UI_ENABLED = false as const;/);
  });

  it("keeps the footer's email contact links on the approved helper", () => {
    expect(footer).toMatch(/href=\{contactEmailLink\("Question for Ajay Sir"\)\}/);
    expect(footer).not.toMatch(/mailto:/);
  });
});

describe("analytics set-up is unchanged (AD-01)", () => {
  it("keeps the GA4 bootstrap exactly as configured", () => {
    const init = read(path.join(ROOT, "public", "ga-init.js"));
    expect(init).toMatch(/gtag\("js", new Date\(\)\);/);
    expect(init).toMatch(/gtag\("config", "G-3R7SSPSTKT"\);/);
    expect(init).toMatch(/if \(!\/\(\^\|\\\/\)auth\\\/\/\.test\(window\.location\.pathname\)\)/);
  });

  it("keeps the GA4 loader, measurement ID and build switch as configured", () => {
    const loader = read(path.join(SRC, "components", "Analytics.tsx"));
    expect(loader).toMatch(/const GA_MEASUREMENT_ID = "G-3R7SSPSTKT";/);
    expect(loader).toMatch(/<Script src="\/ga-init\.js" strategy="afterInteractive" \/>/);
    expect(loader).toMatch(/googletagmanager\.com\/gtag\/js\?id=\$\{GA_MEASUREMENT_ID\}`\} strategy="afterInteractive"/);
    const config = read(path.join(SRC, "lib", "analytics-config.ts"));
    expect(config).toMatch(/return !\["off", "false", "0"\]\.includes/);
    expect(read(path.join(SRC, "app", "layout.tsx"))).toMatch(/<Analytics \/>/);
  });
});

describe("unsupported claims and testimonials are not public (AD-02; institute history: AD-03)", () => {
  const removed: [string, RegExp][] = [
    ["student count", /5,?000\s*\+|students mentored/i],
    ["years of experience", /\b7\s*\+|years of teaching experience/i],
    ["institute count", /institutes taught at|premier institutes/i],
    ["institute history", /physics wallah|\baakash\b|\bnarayana\b/i],
    // Case-sensitive: the removed copy read "— current" and "(Current)";
    // code such as Math.round(current) must not match.
    ["current affiliation", /—\s*current\b|\(Current\)/],
    ["'thousands of aspirants'", /stood in front of thousands/i],
    ["testimonials", /what students say|\bMayank\b|\bRiddhima\b|\bRiddhi\b/],
    ["demo classes", /demo class/i],
    ["doubt support", /doubt support|doubt-solving|ask a doubt/i],
  ];

  it.each(removed)("no %s in site pages or components", (_label, pattern) => {
    expect(publicFacing.filter((f) => pattern.test(read(f))).map(rel)).toEqual([]);
  });
});
