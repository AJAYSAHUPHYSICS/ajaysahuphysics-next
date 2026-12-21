import { Fragment } from "react";

// A letter (plus any other combining marks) followed by U+20D7 COMBINING
// RIGHT ARROW ABOVE, e.g. "E⃗". Many Windows text/math fonts (Cambria Math,
// Source Sans 3) place that arrow beside the letter, so the cluster gets a
// font that stacks it correctly. The characters themselves are unchanged:
// copy/paste and screen readers see exactly the source text.
const VECTOR = /([\p{L}\p{N}][̀-ͯ]*⃗)/u;

/** Renders plain Unicode text, wrapping vector-arrow clusters in .note-vec. */
export default function MathText({ text }: { text: string }) {
  if (!text.includes("⃗")) return <>{text}</>;
  const parts = text.split(VECTOR);
  return (
    <>
      {parts.map((part, i) =>
        i % 2 === 1 ? (
          <span key={i} className="note-vec">
            {part}
          </span>
        ) : (
          <Fragment key={i}>{part}</Fragment>
        )
      )}
    </>
  );
}
