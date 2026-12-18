import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import ClassExamPicker from "@/components/ClassExamPicker";
import ChapterGrid from "@/components/ChapterGrid";
import { class11Chapters } from "@/lib/chapters";
import { JsonLd, breadcrumbJsonLd } from "@/lib/jsonld";
import { hubRobots } from "@/lib/indexing";

export const metadata: Metadata = {
  title: "Class 11 Physics",
  description:
    "Class 11 Physics chapters (mechanics, thermodynamics, oscillations, and waves). Beta notes, short notes and practice questions for every chapter; formula sheets and PYQs are still being rebuilt.",
  alternates: { canonical: "/class-11" },
  robots: hubRobots("class-11"),
};

export default function Class11Page() {
  return (
    <div>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Class 11", path: "/class-11" },
        ])}
      />
      <PageHero
        eyebrow="Class 11 Physics"
        title="The foundation chapters that decide how easy Class 12 feels."
        description="Mechanics, thermodynamics, oscillations, and waves. Notes, short notes and practice questions for each chapter are available as a beta edition (AI-reviewed; human academic review pending). Formula sheets and PYQs are still being rebuilt."
      />

      <section className="bg-ivory">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <ClassExamPicker cls="11" />

          <details className="mt-10 group">
            <summary className="cursor-pointer py-1 text-sm font-semibold text-navy/70 hover:text-gold-deep transition-colors marker:content-none">
              Just want to browse every chapter directly?{" "}
              <span className="text-gold-deep group-open:hidden">Show all &rarr;</span>
            </summary>
            <div className="mt-6">
              <h2 className="sr-only">All Class 11 chapters</h2>
              <ChapterGrid
                chapters={class11Chapters}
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
