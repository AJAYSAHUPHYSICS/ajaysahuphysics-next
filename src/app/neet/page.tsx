import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import EmailButton from "@/components/EmailButton";
import NeetResourceTabs from "@/components/NeetResourceTabs";
import { JsonLd, breadcrumbJsonLd } from "@/lib/jsonld";
import { hubRobots } from "@/lib/indexing";

export const metadata: Metadata = {
  title: "NEET Physics",
  description:
    "NEET physics with Ajay Sahu, focused on NEET's exam pattern. Beta chapter-wise notes and practice questions are available (AI-reviewed; human academic review pending); formula sheets and PYQs are still being rebuilt.",
  alternates: { canonical: "/neet" },
  robots: hubRobots("neet"),
};

const focusAreas = [
  {
    title: "Conceptual clarity over tricks",
    desc: "NEET physics rewards solid fundamentals. Every topic is taught to be understood, not memorized.",
  },
  {
    title: "Single-correct accuracy",
    desc: "NEET's format punishes careless mistakes. New practice questions are being written to tighten accuracy under time pressure.",
  },
  {
    title: "High-yield chapter focus",
    desc: "Optics, Modern Physics, and Electrodynamics carry outsized weight — these get extra attention.",
  },
];

export default function NeetPage() {
  return (
    <div>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "NEET", path: "/neet" },
        ])}
      />
      <PageHero
        eyebrow="NEET Track"
        title="Physics preparation focused entirely on NEET's exam pattern."
        description="NEET physics is often the difference-maker between a good and a great score. Chapter-wise notes, short notes and practice questions are available as a beta edition (AI-reviewed; human academic review pending). Formula sheets and previous year questions are still being rebuilt."
      >
        <EmailButton subject="NEET physics question">
          Email Ajay Sir about NEET physics
        </EmailButton>
      </PageHero>

      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <div className="gold-rule mb-4" />
          <h2 className="font-display text-2xl sm:text-3xl text-navy mb-10">
            How NEET prep is approached here
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {focusAreas.map((f) => (
              <div
                key={f.title}
                className="rounded-lg border border-navy/10 p-6"
              >
                <h3 className="font-semibold text-navy">{f.title}</h3>
                <p className="mt-2 text-sm text-slate leading-relaxed">
                  {f.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-ivory">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <div className="gold-rule mb-4" />
          <h2 className="font-display text-2xl sm:text-3xl text-navy mb-8">
            Resources for NEET
          </h2>
          <NeetResourceTabs />
        </div>
      </section>
    </div>
  );
}
