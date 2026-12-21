import type { ReactNode } from "react";

/**
 * The notebook page: ivory paper with faint ruled lines and an optional
 * gold margin rule that sits just left of the reading column.
 * The handwriting font variable comes from the root layout. The reading column is capped (~50rem) for line length.
 */
export default function NotePaper({
  children,
  margin = true,
  className = "",
}: {
  children: ReactNode;
  /** Show the notebook margin rule (default true). */
  margin?: boolean;
  className?: string;
}) {
  return (
    <div
      className={`note-paper rounded-lg border border-navy/10 shadow-[0_1px_2px_rgba(11,31,69,0.05)] px-3 py-6 sm:px-9 sm:py-9 ${className}`}
    >
      <div className={`relative mx-auto max-w-[52rem] ${margin ? "note-paper--margin pl-4 sm:pl-10" : ""}`}>
        {children}
      </div>
    </div>
  );
}
