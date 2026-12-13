import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import EmailButton from "@/components/EmailButton";
import { JsonLd, breadcrumbJsonLd } from "@/lib/jsonld";

export const metadata: Metadata = {
  title: "About",
  description:
    "About Ajay Sahu and the approach behind AjaySahuPhysics: physics for JEE, NEET and Class 11–12, concepts first and then exam-style practice.",
  alternates: { canonical: "/about" },
};

// Owner decision 4.1 (Stage 1, PR 1): the student and experience figures,
// the "thousands of aspirants" headline and the institute history were
// removed. No evidence is held in the repository. Restore them only with
// that evidence on record, and without implying endorsement by any institute.

const principles = [
  {
    title: "Concepts before shortcuts",
    desc: "Tricks fail under exam pressure. A clear concept never does. Understanding comes first, speed second.",
  },
  {
    title: "Practice that mirrors the exam",
    desc: "Practice questions are being written to match how JEE and NEET actually test a topic, not just to fill a worksheet.",
  },
  {
    title: "Notes you can revise from",
    desc: "Chapter notes are being rebuilt and reviewed so that they're typed, organised and quick to revise from before an exam.",
  },
];

export default function AboutPage() {
  return (
    <div>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "About", path: "/about" },
        ])}
      />
      <PageHero
        eyebrow="About Ajay Sir"
        title="Physics, taught concept first."
        description="Ajay Sahu is a physics teacher building AjaySahuPhysics as an independent platform for JEE, NEET and Class 11–12 physics, focused on how each student learns."
      />

      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <div className="max-w-3xl">
            <div className="gold-rule mb-4" />
            <h2 className="font-display text-2xl sm:text-3xl text-navy">
              Why an independent platform?
            </h2>
            <p className="mt-4 text-slate leading-relaxed">
              Coaching institutes optimize for batches. Ajay Sahu Physics is
              being built around the individual student: as chapters are
              rebuilt and reviewed, the notes and practice are designed
              around what one student needs to improve, not what fits a
              200-seat classroom.
            </p>
            <p className="mt-3 text-slate leading-relaxed">
              The long-term goal is a full independent coaching institute,
              built from the ground up around this approach.
            </p>
            <div className="mt-6">
              <EmailButton subject="Question for Ajay Sir">
                Email Ajay Sir
              </EmailButton>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-ivory">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <div className="gold-rule mb-4" />
          <h2 className="font-display text-2xl sm:text-3xl text-navy mb-10">
            Teaching principles
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {principles.map((p, i) => (
              <div
                key={p.title}
                className="bg-white rounded-lg border border-navy/10 p-6"
              >
                <span className="font-display text-3xl text-gold-deep">
                  0{i + 1}
                </span>
                <h3 className="mt-3 font-semibold text-navy">{p.title}</h3>
                <p className="mt-2 text-sm text-slate leading-relaxed">
                  {p.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
