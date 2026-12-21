import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import ExamTabs from "@/components/ExamTabs";
import { JsonLd, breadcrumbJsonLd } from "@/lib/jsonld";
import { hubRobots } from "@/lib/indexing";

export const metadata: Metadata = {
  title: "Notes",
  description:
    "Chapter-wise physics notes and short notes for Class 11, Class 12, JEE and NEET, in a beta edition for all 30 chapters: AI-reviewed, with human academic review pending.",
  alternates: { canonical: "/notes" },
  robots: hubRobots("notes"),
};

export default function NotesPage() {
  return (
    <div>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Notes", path: "/notes" },
        ])}
      />
      <PageHero
        eyebrow="Notes Hub"
        title="Chapter-wise notes (beta)."
        description="Notes and short notes for all 30 Class 11 and Class 12 chapters are available as a beta edition. Written independently by AjaySahuPhysics with AI assistance and checked by an AI academic review; independent human academic review is still pending. If you find a mistake, please tell us."
      />
      <section className="bg-ivory">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <ExamTabs resourceLabel="Notes" resourceType="notes" />
        </div>
      </section>
    </div>
  );
}
