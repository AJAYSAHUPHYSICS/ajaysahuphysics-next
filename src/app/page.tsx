import type { Metadata } from "next";
import Link from "next/link";
import EmailButton from "@/components/EmailButton";
import ContinueLearning from "@/components/ContinueLearning";
import BookmarkedResources from "@/components/BookmarkedResources";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const resourceCards = [
  {
    title: "Notes",
    href: "/notes",
    desc: "Chapter-wise notes and short notes for all 30 Class 11 and Class 12 chapters, in a beta edition (AI-reviewed; human academic review pending).",
  },
  {
    title: "Formula Sheet",
    href: "/formula-sheet",
    desc: "Chapter-wise formula sheets, being rebuilt with every formula checked and its sources recorded.",
  },
  {
    title: "Practice Questions",
    href: "/dpp",
    desc: "Chapter-wise practice questions with worked solutions, in a beta edition (AI-reviewed; human academic review pending).",
  },
  {
    title: "PYQ",
    href: "/pyq",
    desc: "JEE Main, JEE Advanced and NEET questions, added only after they've been checked against the official papers.",
  },
];

// Owner decisions AD-02 and AD-03 (Stage 1, PR 1): the student-count,
// years-of-experience and institute-count figures and the three student
// testimonials (AD-02), and the institute history (AD-03), were removed. No
// evidence or documented consent is held in the repository. Restore the
// figures and testimonials only with that evidence and consent on record
// (AD-02), and any institute reference only once verified, cleared against
// contractual restrictions and through legal/brand review (AD-03).

export default function Home() {
  return (
    <div>
      <section className="physics-grid bg-navy text-white relative overflow-hidden">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 sm:py-28 lg:py-32">
          <div className="max-w-3xl">
            <p className="text-gold text-xs font-semibold uppercase tracking-[0.2em]">
              JEE Main &middot; JEE Advanced &middot; NEET
            </p>
            <h1 className="mt-5 font-display text-4xl sm:text-5xl lg:text-6xl leading-[1.1]">
              Build clarity.
              <br />
              <span className="text-gold">Master Physics.</span>
            </h1>
            <p className="mt-6 text-white/70 text-base sm:text-lg leading-relaxed max-w-xl">
              Physics by Ajay Sahu, built around one idea: concepts that
              stick, and practice that mirrors the real exam.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <EmailButton subject="Question for Ajay Sir">
                Email Ajay Sir
              </EmailButton>
              <Link
                href="/notes"
                className="inline-flex items-center min-h-6 gap-2 text-sm font-semibold text-white/90 hover:text-gold transition-colors"
              >
                Explore the study hubs
                <span aria-hidden="true">&rarr;</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <ContinueLearning />
      <BookmarkedResources />

      <section className="bg-white border-b border-navy/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <div className="max-w-2xl">
            <p className="text-gold-deep text-xs font-semibold uppercase tracking-[0.2em]">
              Our Mission
            </p>
            <h2 className="mt-4 font-display text-2xl sm:text-3xl lg:text-4xl leading-tight text-navy">
              Make physics a subject students choose to study, not one they
              fear.
            </h2>
            <p className="mt-5 text-slate text-base sm:text-lg leading-relaxed">
              Coaching institutes are built to move large batches through a
              syllabus. Ajay Sahu Physics is built around one student at a
              time — clear concepts first, then practice that mirrors exactly
              what JEE and NEET ask, so every hour of preparation actually
              moves your score.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-ivory">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <div className="flex items-end justify-between flex-wrap gap-4 mb-10">
            <div>
              <div className="gold-rule mb-4" />
              <h2 className="font-display text-2xl sm:text-3xl text-navy">
                Free study resources (beta)
              </h2>
              <p className="mt-3 text-slate leading-relaxed max-w-2xl">
                Notes, short notes and practice questions for every chapter are
                available as a beta edition, written independently by
                AjaySahuPhysics and AI-reviewed; independent human academic review
                is still pending. Formula sheets and PYQs are still being rebuilt.
              </p>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {resourceCards.map((card) => (
              <Link
                key={card.href}
                href={card.href}
                className="group bg-white rounded-lg border border-navy/10 p-6 hover:border-gold hover:shadow-lg transition-all"
              >
                <h3 className="font-display text-xl text-navy group-hover:text-gold-deep transition-colors">
                  {card.title}
                </h3>
                <p className="mt-2 text-sm text-slate leading-relaxed">
                  {card.desc}
                </p>
                <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-gold-deep">
                  Explore <span aria-hidden="true">&rarr;</span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="gold-rule mb-4" />
              <h2 className="font-display text-2xl sm:text-3xl text-navy">
                Pick your track
              </h2>
              <p className="mt-4 text-slate leading-relaxed">
                Whether you&apos;re preparing for engineering entrance or
                medical entrance, the physics fundamentals are the same — the
                application is not. Notes and practice questions are organized
                for each exam and class; PYQs are still being rebuilt.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  href="/jee"
                  className="px-5 py-2.5 rounded-md bg-navy text-white text-sm font-semibold hover:bg-navy-light transition-colors"
                >
                  JEE Track
                </Link>
                <Link
                  href="/neet"
                  className="px-5 py-2.5 rounded-md border border-navy text-navy text-sm font-semibold hover:bg-navy hover:text-white transition-colors"
                >
                  NEET Track
                </Link>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <Link
                href="/class-11"
                className="bg-navy text-white rounded-lg p-6 flex flex-col justify-between min-h-[140px] hover:bg-navy-light transition-colors"
              >
                <span className="font-display text-2xl">Class 11</span>
                <span className="text-sm text-white/60 mt-2">
                  Foundation chapters &rarr;
                </span>
              </Link>
              <Link
                href="/class-12"
                className="bg-navy-deep text-white rounded-lg p-6 flex flex-col justify-between min-h-[140px] hover:bg-navy-light transition-colors"
              >
                <span className="font-display text-2xl">Class 12</span>
                <span className="text-sm text-white/60 mt-2">
                  Advanced chapters &rarr;
                </span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-ivory">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <div className="max-w-3xl">
            <div>
              <div className="gold-rule mb-4" />
              <h2 className="font-display text-2xl sm:text-3xl text-navy">
                About Ajay Sahu
              </h2>
              <p className="mt-4 text-slate leading-relaxed">
                Ajay Sahu is a physics teacher building AjaySahuPhysics as an
                independent platform focused on one thing: helping each
                student understand physics deeply enough to trust it under
                exam pressure.
              </p>
              <blockquote className="mt-6 border-l-2 border-gold pl-5 text-navy font-display text-lg sm:text-xl italic">
                &ldquo;Tricks fail under exam pressure. A clear concept never
                does.&rdquo;
              </blockquote>
              <div className="mt-7">
                <Link
                  href="/about"
                  className="inline-flex items-center min-h-6 gap-1 text-sm font-semibold text-gold-deep hover:text-navy transition-colors"
                >
                  More about Ajay Sir{" "}
                  <span aria-hidden="true">&rarr;</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-navy text-white physics-grid">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <div className="max-w-2xl">
            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl leading-tight">
              Have a question?
            </h2>
            <p className="mt-4 text-white/70 max-w-md leading-relaxed">
              Email Ajay Sir. The button opens your own email app with a
              subject filled in; nothing is sent until you send it.
            </p>
            <div className="mt-6">
              <EmailButton subject="Question for Ajay Sir">
                Email Ajay Sir
              </EmailButton>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
