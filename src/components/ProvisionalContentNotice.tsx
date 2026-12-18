import Link from "next/link";

/** Short label used wherever a provisional (beta) resource is described. */
export const PROVISIONAL_LABEL = "Beta: AI-reviewed, human academic review pending";

/**
 * Shown at the top of every page that renders a PROVISIONAL / BETA chapter
 * package (status "provisional"). It states plainly what checking the
 * material has had and what it has not: it is never described as
 * human-certified, officially approved or error-free.
 */
export default function ProvisionalContentNotice() {
  return (
    <aside
      role="note"
      aria-label="Beta edition"
      className="mb-6 rounded-lg border border-gold/50 bg-white p-4 text-sm leading-relaxed text-slate sm:p-5"
    >
      <p>
        <span className="mr-2 inline-block rounded bg-navy px-2 py-0.5 text-xs font-semibold uppercase tracking-wide text-white">
          Beta
        </span>
        <strong className="text-navy">Provisional edition.</strong> Written independently by AjaySahuPhysics with AI
        assistance, and checked by an AI academic review with automated numerical checks.{" "}
        <strong className="text-navy">Independent human academic review is still pending</strong>, so mistakes are
        possible. Please check important results against your textbook, and{" "}
        <Link href="/contact" className="font-semibold text-gold-deep underline underline-offset-2 hover:text-navy">
          tell us about any error
        </Link>
        .
      </p>
    </aside>
  );
}
