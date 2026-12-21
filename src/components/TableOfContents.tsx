export type TocItem = { id: string; label: string };

/**
 * Plain anchor links to in-page section ids — smooth scrolling comes
 * from the global `scroll-behavior: smooth` rule (see globals.css),
 * so this component needs zero client JS. Renders nothing below 3
 * sections, where a table of contents adds more clutter than value.
 *
 * Styled as a notebook "index" card (handwritten label, gold leader
 * rule per entry). The handwriting font variable is set on <html> by
 * the root layout, with a cursive fallback.
 */
export default function TableOfContents({ items }: { items: TocItem[] }) {
  if (items.length < 3) return null;

  return (
    <nav
      aria-label="Sections in this chapter"
      className="mb-8 rounded-lg border border-gold/45 bg-white/80 px-4 py-4 sm:px-6 sm:py-5"
    >
      <p className="font-hand text-[1.7rem] leading-none text-gold-ink mb-3" aria-hidden="true">
        In this chapter
      </p>
      <ul className="grid gap-x-8 sm:grid-cols-2">
        {items.map((item) => (
          <li key={item.id} className="border-b border-dashed border-gold/35">
            <a
              href={`#${item.id}`}
              className="flex items-start gap-2 py-2 text-[0.95rem] font-medium leading-snug text-navy hover:text-gold-ink transition-colors focus-visible:outline-2 focus-visible:outline-gold rounded-sm"
            >
              <span aria-hidden="true" className="text-gold mt-[0.05rem]">›</span>
              <span className="min-w-0">{item.label}</span>
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
