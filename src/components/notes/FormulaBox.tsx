import MathText from "./MathText";

export type FormulaLine = { label: string; expression: string };

/**
 * Formula box. Expressions stay real, selectable Unicode text in the
 * math font stack. The whole list is ONE horizontally scrollable,
 * keyboard-focusable region (one tab stop per box), with scroll shadows
 * as the visual affordance, so a long formula never widens the page.
 */
export default function FormulaBox({
  formulas,
  title = "Key formulas",
}: {
  formulas: FormulaLine[];
  /** Handwritten label above the box. */
  title?: string;
}) {
  if (formulas.length === 0) return null;
  return (
    <div className="note-formula my-4 rounded-md border border-gold/45 overflow-hidden bg-[var(--formula-bg)]">
      <p className="font-hand text-[1.6rem] leading-none text-gold-ink px-4 pt-3 sm:px-5" aria-hidden="true">
        {title}
      </p>
      <div
        className="note-formula-scroll px-4 pt-1.5 pb-3 sm:px-5"
        tabIndex={0}
        role="region"
        aria-label={`${title} (scrolls sideways if wide)`}
      >
        <dl className="inline-block min-w-full align-top">
          {formulas.map((f, i) => (
            <div
              key={`${i}-${f.expression}`}
              className="py-2 border-t border-dashed border-gold/40 first:border-t-0 sm:grid sm:grid-cols-[12rem_auto] sm:items-baseline sm:gap-5"
            >
              <dt className="text-[0.8rem] font-semibold uppercase tracking-wide text-gold-ink whitespace-normal">
                {f.label}
              </dt>
              <dd className="note-math mt-0.5 sm:mt-0">
                <MathText text={f.expression} />
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}
