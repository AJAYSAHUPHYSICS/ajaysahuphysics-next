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
      <H className="note-heading-rule note-topic font-hand text-[2.5rem] sm:text-[3rem] leading-[1.2]">
        {children}
      </H>
    </header>
  );
}

/**
 * Topic heading: red handwriting with a wavy red underline, as in the
 * reference notes. `numbered` prefixes a CSS-counter "1." (visual only;
 * the heading text itself is not rewritten). `id` makes it a TOC anchor.
 */
export function TopicHeading({
  children,
  id,
  level = 3,
  numbered = false,
}: {
  children: ReactNode;
  id?: string;
  level?: HeadingLevel;
  numbered?: boolean;
}) {
  const H = `h${level}` as const;
  const size =
    level === 2
      ? "text-[2.25rem] sm:text-[2.5rem]"
      : level === 3
        ? "text-[2rem] sm:text-[2.3rem]"
        : "text-[1.75rem] sm:text-[1.95rem]";
  return (
    <H id={id} className={`note-heading-rule note-topic font-hand ${size} leading-[1.2] mb-3 scroll-mt-24${numbered ? " note-topic--numbered" : ""}`}>
      {children}
    </H>
  );
}

/**
 * Part divider: a heading-only section (toLegacyNotes emits one per
 * package part). Rendered as a large centred red title with a wavy underline.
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
    <div className="pt-2 text-center scroll-mt-24" id={id}>
      <H className="note-topic font-hand text-[2.4rem] sm:text-[2.9rem] leading-tight">
        <span className="note-underline">{children}</span>
      </H>
    </div>
  );
}

/** Small handwritten margin-style annotation (right-aligned from sm up; in normal flow so it never overlaps boxes). */
export function MarginNote({ children }: { children: ReactNode }) {
  return (
    <aside
      aria-label="Margin note"
      className="font-hand text-[1.55rem] leading-snug text-[var(--note-red)] -rotate-1 my-2 sm:text-right sm:pr-2"
    >
      {children}
    </aside>
  );
}

/** Gold highlighter mark for a key phrase. */
export function Highlight({ children }: { children: ReactNode }) {
  return <mark className="note-highlight">{children}</mark>;
}
