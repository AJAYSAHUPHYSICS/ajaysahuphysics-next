import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import EmailButton from "@/components/EmailButton";
import JeeMainAdvancedPicker from "@/components/JeeMainAdvancedPicker";
import { JsonLd, breadcrumbJsonLd } from "@/lib/jsonld";
import { hubRobots } from "@/lib/indexing";

export const metadata: Metadata = {
  title: "JEE Physics",
  description:
    "JEE Main and JEE Advanced physics with Ajay Sahu. Beta chapter-wise notes and practice questions are available (AI-reviewed; human academic review pending); formula sheets and PYQs are still being rebuilt.",
  alternates: { canonical: "/jee" },
  robots: hubRobots("jee"),
};

export default function JeePage() {
  return (
    <div>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "JEE", path: "/jee" },
        ])}
      />
      <PageHero
        eyebrow="JEE Track"
        title="Physics preparation built for both JEE Main and JEE Advanced."
        description="From Class 11 mechanics to Class 12 modern physics, notes, short notes and practice questions for every chapter are available as a beta edition (AI-reviewed; human academic review pending). Formula sheets and previous year questions are still being rebuilt."
      >
        <EmailButton subject="JEE physics question">
          Email Ajay Sir about JEE physics
        </EmailButton>
      </PageHero>

      <section className="bg-ivory">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <JeeMainAdvancedPicker />
        </div>
      </section>
    </div>
  );
}
