import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import ExamTabs from "@/components/ExamTabs";
import { JsonLd, breadcrumbJsonLd } from "@/lib/jsonld";
import { hubRobots } from "@/lib/indexing";

export const metadata: Metadata = {
  title: "Practice Questions",
  description:
    "Chapter-wise physics practice questions with solutions for Class 11, Class 12, JEE and NEET, in a beta edition for all 30 chapters: AI-reviewed, with human academic review pending.",
  alternates: { canonical: "/dpp" },
  robots: hubRobots("dpp"),
};

export default function DppPage() {
  return (
    <div>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Practice Questions", path: "/dpp" },
        ])}
      />
      <PageHero
        eyebrow="Practice Questions Hub"
        title="Practice Questions, chapter by chapter."
        description="Practice questions with worked solutions for all 30 chapters are available as a beta edition. Written independently by AjaySahuPhysics with AI assistance and checked by an AI academic review; independent human academic review is still pending. Previous year questions are still being rebuilt."
      />
      <section className="bg-ivory">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <ExamTabs resourceLabel="Practice Questions" resourceType="dpp" />
        </div>
      </section>
    </div>
  );
}
