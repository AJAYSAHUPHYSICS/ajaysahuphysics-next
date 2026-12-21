export type TocItem = { id: string; label: string };

/**
 * Plain anchor links to in-page section ids — smooth scrolling comes
 * from the global `scroll-behavior: smooth` rule (see globals.css),
 * so this component needs zero client JS. Renders nothing below 3
 * sections, where a table of contents adds more clutter than value.
 *
 * Styled as the reference notes' contents list: a dashed red box with a
 * red handwritten label and an ink-dot list in blue ink. The handwriting font variable is set on <html> by
 * the root layout, with a cursive fallback.
 */
export default function TableOfContents({ items }: { items: TocItem[] }) {
  if (items.length < 3) return null;

  return (
    <nav
      aria-label="Sections in this chapter"
      className="note-box mb-8 px-4 py-4 sm:px-6 sm:py-5"
    >
      <p className="font-hand text-[1.8rem] leading-none text-[var(--note-red)] mb-3" aria-hidden="true">
        In this chapter
      </p>
      <ul className="grid gap-x-8 sm:grid-cols-2">
        {items.map((item) => (
          <li key={item.id}>
            <a
              href={`#${item.id}`}
              className="flex items-start gap-2 py-1 leading-snug text-[var(--note-text)] hover:text-[var(--note-red)] hover:underline transition-colors focus-visible:outline-2 focus-visible:outline-gold rounded-sm"
            >
              {/* Bullets, not numbers: the list also holds part titles, which the
                  numbered topic headings skip, so numbers here would not match. */}
              <span className="note-bullet" style={{ marginTop: "0.5em" }} aria-hidden="true" />
              <span className="min-w-0">{item.label}</span>
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
