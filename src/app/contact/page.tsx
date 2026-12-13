import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import EmailButton from "@/components/EmailButton";
import { siteConfig, contactEmailLink } from "@/lib/site-config";
import { JsonLd, breadcrumbJsonLd } from "@/lib/jsonld";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Ajay Sahu Physics by email, or find Ajay Sahu on Instagram and LinkedIn.",
  alternates: { canonical: "/contact" },
};

// Owner decision AD-12: email is the only contact path. There is no contact
// or lead form, and no messaging-app link; the email links open the
// visitor's own email app with a subject filled in and nothing else.
const channels = [
  {
    label: "Email",
    value: siteConfig.email,
    note: "For questions, or anything that needs a written reply.",
    href: contactEmailLink("Question for Ajay Sir"),
  },
  {
    label: "Instagram",
    value: siteConfig.instagramHandle,
    note: "Physics tips and updates from Ajay Sahu.",
    href: siteConfig.instagram,
  },
  {
    label: "LinkedIn",
    value: "Ajay Sahu",
    note: "Ajay Sahu's professional profile.",
    href: siteConfig.linkedin,
  },
];

export default function ContactPage() {
  return (
    <div>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Contact", path: "/contact" },
        ])}
      />
      <PageHero
        eyebrow="Contact"
        title="Have a question? Email Ajay Sir."
        description="The button opens your own email app with the address and a subject filled in. Nothing is sent until you send it."
      >
        <EmailButton subject="Question for Ajay Sir">
          Email Ajay Sir
        </EmailButton>
      </PageHero>

      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {channels.map((c) => (
              <div
                key={c.label}
                className="rounded-lg border border-navy/10 p-7 hover:border-gold hover:shadow-lg transition-all"
              >
                <h2 className="font-display text-xl text-navy">{c.label}</h2>
                <a
                  href={c.href}
                  target={c.href.startsWith("http") ? "_blank" : undefined}
                  rel={c.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="mt-2 inline-block text-gold-deep font-semibold hover:underline break-all"
                >
                  {c.value}
                </a>
                <p className="mt-3 text-sm text-slate leading-relaxed">
                  {c.note}
                </p>
              </div>
            ))}
          </div>

          <p className="mt-10 text-sm text-slate">
            How the site handles your data, including emails you send, is
            described in the{" "}
            <Link href="/privacy" className="underline hover:text-navy">
              privacy notice
            </Link>{" "}
            (a draft, pending legal review).
          </p>
        </div>
      </section>
    </div>
  );
}
