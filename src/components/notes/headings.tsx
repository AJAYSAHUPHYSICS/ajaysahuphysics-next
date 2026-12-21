import type { ReactNode } from "react";

type HeadingLevel = 2 | 3 | 4;

/**
 * Chapter title in handwriting with a hand-drawn gold underline. The
 * notes routes already print an <h2> page title, so the displays do not
 * use this by default; it is ready for standalone/rebuilt layouts.
 */
export function ChapterTitle({
  children,
  eyebrow,
  level = 2,
}: {
  children: ReactNode;
  /** Small printed line above the title, e.g. "Class 11 · Mechanics". */
  eyebrow?: ReactNode;
  level?: HeadingLevel;
}) {
  const H = `h${level}` as const;
  return (
    <header className="mb-6">
      {eyebrow ? (
        <p className="text-xs font-semibold uppercase tracking-wider text-gold-ink mb-1">{eyebrow}</p>
      ) : null}
      <H className="note-heading-rule font-hand text-[2.5rem] sm:text-[3rem] leading-[1.2] text-navy">
        {children}
      </H>
    </header>
  );
}

/**
 * Topic heading: handwritten, navy, with the gold underline. A leading
 * "1." style number in the heading text is kept as-is (content is not
 * rewritten). `id` makes it a TOC anchor target.
 */
export function TopicHeading({
  children,
  id,
  level = 3,
}: {
  children: ReactNode;
  id?: string;
  level?: HeadingLevel;
}) {
  const H = `h${level}` as const;
  const size =
    level === 2
      ? "text-[2.25rem] sm:text-[2.5rem]"
      : level === 3
        ? "text-[2rem] sm:text-[2.3rem]"
        : "text-[1.75rem] sm:text-[1.95rem]";
  return (
    <H id={id} className={`note-heading-rule font-hand ${size} leading-[1.2] text-navy mb-3 scroll-mt-24`}>
      {children}
    </H>
  );
}

/**
 * Part divider: a heading-only section (toLegacyNotes emits one per
 * package part). Rendered as a gold-ruled handwritten band.
 */
export function PartDivider({
  children,
  id,
  level = 3,
}: {
  children: ReactNode;
  id?: string;
  level?: HeadingLevel;
}) {
  const H = `h${level}` as const;
  return (
    <div className="flex items-center gap-3 pt-2" id={id}>
      <span aria-hidden="true" className="h-px flex-1 bg-gold/60" />
      <H className="font-hand text-[2.1rem] sm:text-[2.4rem] leading-tight text-gold-ink text-center scroll-mt-24">
        {children}
      </H>
      <span aria-hidden="true" className="h-px flex-1 bg-gold/60" />
    </div>
  );
}

/** Small handwritten margin-style annotation (right-aligned from sm up; in normal flow so it never overlaps boxes). */
export function MarginNote({ children }: { children: ReactNode }) {
  return (
    <aside
      aria-label="Margin note"
      className="font-hand text-[1.55rem] leading-snug text-gold-ink -rotate-1 my-2 sm:text-right sm:pr-2"
    >
      {children}
    </aside>
  );
}

/** Gold highlighter mark for a key phrase. */
export function Highlight({ children }: { children: ReactNode }) {
  return <mark className="note-highlight">{children}</mark>;
}
