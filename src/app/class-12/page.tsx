import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import ClassExamPicker from "@/components/ClassExamPicker";
import ChapterGrid from "@/components/ChapterGrid";
import { class12Chapters } from "@/lib/chapters";
import { JsonLd, breadcrumbJsonLd } from "@/lib/jsonld";
import { hubRobots } from "@/lib/indexing";

export const metadata: Metadata = {
  title: "Class 12 Physics",
  description:
    "Class 12 Physics chapters (electrostatics, current electricity, optics, and modern physics). Beta notes, short notes and practice questions for every chapter; formula sheets and PYQs are still being rebuilt.",
  alternates: { canonical: "/class-12" },
  robots: hubRobots("class-12"),
};

export default function Class12Page() {
  return (
    <div>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Class 12", path: "/class-12" },
        ])}
      />
      <PageHero
        eyebrow="Class 12 Physics"
        title="The chapters that carry the most weight in JEE and NEET."
        description="Electrostatics, current electricity, optics, and modern physics. Notes, short notes and practice questions for each chapter are available as a beta edition (AI-reviewed; human academic review pending). Formula sheets and PYQs are still being rebuilt."
      />

      <section className="bg-ivory">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <ClassExamPicker cls="12" />

          <details className="mt-10 group">
            <summary className="cursor-pointer py-1 text-sm font-semibold text-navy/70 hover:text-gold-deep transition-colors marker:content-none">
              Just want to browse every chapter directly?{" "}
              <span className="text-gold-deep group-open:hidden">Show all &rarr;</span>
            </summary>
            <div className="mt-6">
              <h2 className="sr-only">All Class 12 chapters</h2>
              <ChapterGrid
                chapters={class12Chapters}
                resourceLabel="chapter"
                linkToChapterPage
              />
            </div>
          </details>
        </div>
      </section>
    </div>
  );
}
