import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import { siteConfig, contactEmailLink } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Privacy notice (draft)",
  description: "How AjaySahuPhysics handles your data. Draft pending legal review.",
  alternates: { canonical: "/privacy" },
  robots: { index: false, follow: true },
};

const section = "mt-10";
const h2 = "font-display text-2xl text-navy";
const p = "mt-3 text-slate leading-relaxed";

// IMPORTANT: this text describes the site's actual data flows, but it is a
// DRAFT. It must be reviewed and approved by qualified counsel (DPDP Act
// 2023 and Rules) before it is relied on, and before any cloud storage of
// study progress is switched on. See docs/phase-2/LEGAL_REVIEW_CHECKLIST.md.
//
// Every statement outside "Points still being confirmed" is checked against
// the code (privacy-notice-accuracy.test.ts). The points in that section are
// open questions for counsel and the owner: don't answer them here with
// invented retention periods, legal bases, transfer arrangements or
// provider practices.
export default function PrivacyPage() {
  return (
    <div className="bg-ivory">
      <PageHero eyebrow="Privacy" title="How we handle your data" description="A plain-language description of what AjaySahuPhysics stores, where, and why." />
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-12">
        <p role="note" className="rounded-md border border-gold/50 bg-gold/10 px-4 py-3 text-sm text-navy">
          <strong>Draft notice, pending legal review.</strong> This page describes how the site works today. Its wording is being reviewed before it is finalised, and some points are still being confirmed (listed at the end).
        </p>

        <section className={section}>
          <h2 className={h2}>Progress saved in your browser</h2>
          <p className={p}>
            Bookmarks, your chapter checklist, mistakes you record, revision rounds, goals, your study streak, a 30-day activity history, reading position, recent searches and recently viewed pages are saved <strong>only in your browser</strong> (local storage). We can&apos;t see them. You can download or remove them at any time from <Link href="/account" className="underline hover:text-navy">your account page</Link>, which works without signing in.
          </p>
        </section>

        <section className={section}>
          <h2 className={h2}>If you create an account</h2>
          <p className={p}>
            Creating an account isn&apos;t offered on the site at the moment. If it is offered, accounts are provided by Supabase, our authentication provider. It stores your email address, a securely hashed password and sign-in records so you can log in. Creating an account doesn&apos;t copy your study progress anywhere: it stays in your browser.
          </p>
          <p className={p}>
            A cloud copy of study progress isn&apos;t available yet. If it is offered in future, it will be off until you turn it on, and it will need a verified email address and your consent. It would hold your bookmarks, chapter checklist, revision rounds, mistakes, goals and study streak. These would never be copied: activity history, searches, reading position and recently viewed pages. You could withdraw your consent at any time: uploads would stop and the copy stored with your account would be deleted, while the progress saved in your browser stays there. A dated record of your consent choices is kept.
          </p>
        </section>

        <section className={section}>
          <h2 className={h2}>Analytics</h2>
          <p className={p}>
            We use Google Analytics 4 to understand how the site is used so we can improve it. The site sends it the pages you visit, which chapter a search led to and how many results it found, with a rough length band for the search (never the words you typed), and clicks on resource links. We don&apos;t send it your saved progress or your email address.
          </p>
          <p className={p}>
            That isn&apos;t everything Google Analytics receives. Like most analytics tools, it also collects some technical information automatically when a page loads, such as your browser and device type and your approximate location. Exactly what it collects, and how long it keeps it, are among the points still being confirmed below.
          </p>
          <p className={p}>
            On the sign-in pages (addresses starting with /auth/) the analytics script loads but isn&apos;t set up, so it records nothing there. Google Analytics may set cookies or similar identifiers in your browser; which ones, and the settings that control them, are among the points still being confirmed below.
          </p>
        </section>

        <section className={section}>
          <h2 className={h2}>Contacting us</h2>
          <p className={p}>
            The site has no contact form and doesn&apos;t collect your name, class or exam. Contact is by email only: the email buttons and links open your own email app with our address ({siteConfig.email}) and a subject line filled in. Nothing is sent until you send the email yourself, and the website doesn&apos;t receive or store what you write. Emails you send arrive in that mailbox.
          </p>
          <p className={p}>
            There is no newsletter, mailing list or sign-up form, and the site doesn&apos;t ask for your email address. What you type or choose in the study tools (search, filters, your chapter checklist, mistake notes, goals and revision) is saved only in your browser, as described above; analytics receives only what the Analytics section lists.
          </p>
        </section>

        <section className={section}>
          <h2 className={h2}>Hosting and links to other sites</h2>
          <p className={p}>
            The site is hosted on GitHub Pages. As with any website, the host receives technical information such as your IP address when your browser requests a page.
          </p>
          <p className={p}>
            The site links to Instagram and LinkedIn. Following those links takes you to those sites, outside AjaySahuPhysics.
          </p>
        </section>

        <section className={section}>
          <h2 className={h2}>Your choices</h2>
          <ul className="mt-3 list-disc pl-6 space-y-2 text-slate">
            <li>Download everything this browser stores for us, or remove it, from your account page.</li>
            <li>To delete your account, ask us through the <Link href="/contact" className="underline hover:text-navy">contact page</Link>. Deleting it yourself from the account page isn&apos;t available yet; the account page will say so until it is.</li>
            <li>Signing out never deletes the progress saved in your browser.</li>
          </ul>
        </section>

        <section className={section} aria-labelledby="privacy-open-points">
          <h2 id="privacy-open-points" className={h2}>Points still being confirmed</h2>
          <p className={p}>
            These details haven&apos;t been confirmed yet and are part of the legal review of this notice:
          </p>
          <ul className="mt-3 list-disc pl-6 space-y-2 text-slate">
            <li>Which cookies or identifiers Google Analytics sets, and which of its optional measurement features are switched on.</li>
            <li>How long Google Analytics keeps the data, and where it is processed.</li>
            <li>What GitHub Pages records when it serves the site, and for how long.</li>
            <li>How long emails sent to our address are kept, and who can read them.</li>
            <li>What applies when you follow the links to Instagram or LinkedIn.</li>
            <li>Who is responsible for your data, and the contact details for privacy questions.</li>
            <li>Whether any additional consent is needed for visitors who are minors.</li>
          </ul>
        </section>

        <section className={section}>
          <h2 className={h2}>Contact</h2>
          <p className={p}>
            Questions about your data: email <a href={contactEmailLink("Privacy question")} className="underline hover:text-navy break-all">{siteConfig.email}</a>, or see the <Link href="/contact" className="underline hover:text-navy">contact page</Link>.
          </p>
        </section>
      </div>
    </div>
  );
}
