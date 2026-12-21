import type { ReactNode } from "react";
import MathText from "./MathText";

export type CalloutKind =
  | "definition"
  | "concept"
  | "tip"
  | "observation"
  | "mistake"
  | "exam-alert"
  | "summary"
  | "revision"
  | "practice";

/** Default visible label for each kind (the label, not colour, carries meaning). */
export const CALLOUT_LABELS: Record<CalloutKind, string> = {
  definition: "Definition",
  concept: "Concept",
  tip: "Teacher's tip",
  observation: "Observation",
  mistake: "Common mistake",
  "exam-alert": "Exam alert",
  summary: "Summary",
  revision: "Quick revision",
  practice: "Practice question",
};

const ICON_PATHS: Record<CalloutKind, string> = {
  definition: "M4 5h11a3 3 0 0 1 3 3v11H7a3 3 0 0 1-3-3V5zm3 14V8m4 2h4m-4 3h4",
  concept: "M12 3a6 6 0 0 0-3.5 10.9V17h7v-3.1A6 6 0 0 0 12 3zm-2 17h4",
  tip: "M4 20l4-1 11-11-3-3L5 16l-1 4zm10-13l3 3",
  observation: "M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6S2 12 2 12zm10 3a3 3 0 1 0 0-6 3 3 0 0 0 0 6z",
  mistake: "M12 3l9.5 17h-19L12 3zm0 6v5m0 3v.5",
  "exam-alert": "M12 3v2m6.4.6l-1.4 1.4M21 12h-2M5 12H3m3-5L4.6 5.6M8 18h8m-6 3h4M12 7a5 5 0 0 0-3 9h6a5 5 0 0 0-3-9z",
  summary: "M5 4h14v16H5zM8 8h8M8 12h8M8 16h5",
  revision: "M4 12a8 8 0 1 0 2.3-5.6M4 4v4h4",
  practice: "M9 9a3 3 0 1 1 4 2.8c-.6.3-1 .9-1 1.6V15m0 3v.5M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20z",
};

function CalloutIcon({ kind }: { kind: CalloutKind }) {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="shrink-0"
    >
      <path d={ICON_PATHS[kind]} />
    </svg>
  );
}

/**
 * Base callout box. role="note" with an accessible name built from the
 * visible label (+ optional title), so the box type is announced and is
 * never conveyed by colour alone.
 */
export default function Callout({
  kind,
  title,
  label,
  children,
  className = "",
}: {
  kind: CalloutKind;
  /** Optional topic title shown after the label, e.g. "Displacement". */
  title?: ReactNode;
  /** Override the default label text for the kind. */
  label?: string;
  children: ReactNode;
  className?: string;
}) {
  const text = label ?? CALLOUT_LABELS[kind];
  const accessibleName = typeof title === "string" ? `${text}: ${title}` : text;
  return (
    <div
      role="note"
      aria-label={accessibleName}
      data-kind={kind}
      className={`note-callout px-4 py-3.5 sm:px-5 sm:py-4 ${className}`}
    >
      <p className="note-callout__label flex items-center gap-2 mb-1.5" aria-hidden="true">
        <CalloutIcon kind={kind} />
        <span className="font-hand text-[1.6rem] leading-none">{text}</span>
        {title ? (
          <span className="font-semibold text-navy text-[0.95rem] leading-snug">· {title}</span>
        ) : null}
      </p>
      <div className="text-note-text [&>*+*]:mt-2">{children}</div>
    </div>
  );
}

type BoxProps = { title?: ReactNode; label?: string; children: ReactNode; className?: string };

export const DefinitionBox = (p: BoxProps) => <Callout kind="definition" {...p} />;
export const ConceptBox = (p: BoxProps) => <Callout kind="concept" {...p} />;
export const TeacherTip = (p: BoxProps) => <Callout kind="tip" {...p} />;
export const Observation = (p: BoxProps) => <Callout kind="observation" {...p} />;
export const CommonMistake = (p: BoxProps) => <Callout kind="mistake" {...p} />;
export const ExamAlert = (p: BoxProps) => <Callout kind="exam-alert" {...p} />;

/** Summary / revision boxes accept either free children or a list of points. */
type ListBoxProps = Omit<BoxProps, "children"> & { points?: string[]; children?: ReactNode };

function PointsOrChildren({ points, children }: { points?: string[]; children?: ReactNode }) {
  return (
    <>
      {children}
      {points && points.length > 0 ? <KeyPointsInline points={points} /> : null}
    </>
  );
}

function KeyPointsInline({ points }: { points: string[] }) {
  return (
    <ul className="space-y-1.5">
      {points.map((p, i) => (
        <li key={`${i}-${p}`} className="flex items-start gap-2.5">
          <span className="note-bullet" aria-hidden="true" />
          <span className="min-w-0">
            <MathText text={p} />
          </span>
        </li>
      ))}
    </ul>
  );
}

export const SummaryBox = ({ points, children, ...rest }: ListBoxProps) => (
  <Callout kind="summary" {...rest}>
    <PointsOrChildren points={points}>{children}</PointsOrChildren>
  </Callout>
);
export const RevisionBox = ({ points, children, ...rest }: ListBoxProps) => (
  <Callout kind="revision" {...rest}>
    <PointsOrChildren points={points}>{children}</PointsOrChildren>
  </Callout>
);
