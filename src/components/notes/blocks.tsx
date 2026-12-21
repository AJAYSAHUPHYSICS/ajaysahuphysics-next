import type { ReactNode } from "react";
import MathText from "./MathText";
import Callout from "./Callout";

/** Ink-dot bullet list for a section's key points. */
export function KeyPoints({ points, dense = false }: { points: string[]; dense?: boolean }) {
  if (points.length === 0) return null;
  return (
    <ul className={dense ? "space-y-1.5" : "space-y-2.5"}>
      {points.map((p, i) => (
        <li key={`${i}-${p}`} className="flex items-start gap-3">
          <span className="note-bullet" aria-hidden="true" />
          <span className="min-w-0">
            <MathText text={p} />
          </span>
        </li>
      ))}
    </ul>
  );
}

/** Numbered derivation / solution steps with handwritten step numbers. */
export function DerivationSteps({
  steps,
  title,
  result,
}: {
  steps: ReactNode[];
  /** Optional handwritten label, e.g. "Derivation". */
  title?: string;
  /** Optional final result line, shown in the math font. */
  result?: string;
}) {
  return (
    <div className="my-4">
      {title ? <p className="note-sub mb-2">{title}</p> : null}
      <ol className="space-y-2.5">
        {steps.map((s, i) => (
          <li key={i} className="flex items-start gap-3">
            <span
              aria-hidden="true"
              className="font-hand text-[1.3rem] leading-none text-[var(--note-red)] w-7 h-7 shrink-0 rounded-full border-[1.5px] border-[var(--note-red)] flex items-center justify-center mt-0.5"
            >
              {i + 1}
            </span>
            <span className="sr-only">Step {i + 1}: </span>
            <span className="min-w-0 pt-0.5">{typeof s === "string" ? <MathText text={s} /> : s}</span>
          </li>
        ))}
      </ol>
      {result ? (
        <div className="mt-3 note-formula note-formula-scroll px-4 py-2" tabIndex={0} role="region" aria-label="Result">
          <span className="font-hand text-[1.4rem] text-[var(--note-red)] mr-2" aria-hidden="true">∴</span>
          <span className="note-math">
            <MathText text={result} />
          </span>
        </div>
      ) : null}
    </div>
  );
}

/** Final answer line for a solved example. */
export function AnswerLine({ children }: { children: ReactNode }) {
  return (
    <p className="mt-3 note-answer">
      <span className="mr-1.5">Ans:</span>
      <span className="min-w-0">{typeof children === "string" ? <MathText text={children} /> : children}</span>
    </p>
  );
}

/**
 * Solved example card: label → problem → (solution slot). Stateless, so
 * it works in server components; JeeNotesDisplay supplies the reveal
 * button and solution as children.
 */
export function SolvedExample({
  label,
  problem,
  children,
  id,
}: {
  /** e.g. "Illustration 1 — Lami's Theorem". */
  label: string;
  problem: ReactNode;
  children?: ReactNode;
  id?: string;
}) {
  return (
    <article
      id={id}
      aria-label={label}
      className="note-example note-question relative py-1"
    >
      <p className="font-hand note-qno text-[1.65rem] leading-tight mb-1">Solved example</p>
      <h3 className="font-bold text-[var(--note-strong)] mb-1 leading-snug">{label}</h3>
      <div className="text-[var(--note-strong)]">{problem}</div>
      {children}
    </article>
  );
}

/** Practice question (no solution shown). */
export function PracticeQuestion({
  number,
  question,
  options,
  hint,
}: {
  number: number;
  question: ReactNode;
  /** Optional MCQ options, labelled (A), (B), ... */
  options?: string[];
  hint?: ReactNode;
}) {
  return (
    <Callout kind="practice" label={`Practice question ${number}`}>
      <div className="text-navy">{question}</div>
      {options && options.length > 0 ? (
        <ol className="grid gap-1.5 sm:grid-cols-2">
          {options.map((o, i) => (
            <li key={`${i}-${o}`} className="flex gap-2">
              <span className="font-bold text-[var(--note-strong)]">({String.fromCharCode(65 + i)})</span>
              <span className="min-w-0">{o}</span>
            </li>
          ))}
        </ol>
      ) : null}
      {hint ? (
        <p className="text-[0.95rem]">
          <span className="font-hand text-[1.45rem] note-sol mr-1.5">Hint:</span>
          {hint}
        </p>
      ) : null}
    </Callout>
  );
}

/** Diagram / figure frame with numbered handwritten caption. */
export function FigureFrame({
  children,
  caption,
  number,
}: {
  /** The figure: <img>, <svg>, etc. Must carry its own alt text / title. */
  children: ReactNode;
  caption: ReactNode;
  number?: number | string;
}) {
  return (
    <figure className="note-figure my-5">
      <div className="overflow-x-auto flex justify-center [&_img]:max-w-full [&_img]:h-auto [&_svg]:max-w-full [&_svg]:h-auto">
        {children}
      </div>
      <figcaption className="mt-1 text-center text-[0.95rem] text-[var(--note-red)]">
        {number !== undefined ? (
          <span className="font-hand text-[1.45rem] mr-2">Fig. {number}</span>
        ) : null}
        {caption}
      </figcaption>
    </figure>
  );
}
