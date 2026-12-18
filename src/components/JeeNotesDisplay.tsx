"use client";

import { useState } from "react";
import { estimateReadingMinutes } from "@/lib/reading-time";
import ReadingTimeBadge from "./ReadingTimeBadge";
import { NotePaper, SolvedExample, DerivationSteps, AnswerLine, MathText } from "./notes";

export type WorkedExample = {
  title: string;
  problem: string;
  solutionSteps: string[];
  answer: string;
};

export type ChapterJeeNotes = {
  chapterName: string;
  className: "11" | "12";
  intro: string;
  examples: WorkedExample[];
};

export default function JeeNotesDisplay({ notes }: { notes: ChapterJeeNotes }) {
  const [revealed, setRevealed] = useState<Record<number, boolean>>({});

  const minutes = estimateReadingMinutes(
    notes.intro,
    notes.examples.map((ex) => ex.problem),
    notes.examples.flatMap((ex) => ex.solutionSteps),
    notes.examples.map((ex) => ex.answer)
  );

  return (
    <NotePaper>
      <div className="mb-4">
        <ReadingTimeBadge minutes={minutes} />
      </div>
      <p className="mb-7">{notes.intro}</p>
      <div className="space-y-6">
        {notes.examples.map((ex, idx) => {
          const isRevealed = !!revealed[idx];
          const solutionId = `jee-solution-${idx}`;
          return (
            <SolvedExample key={ex.title} label={ex.title} problem={
                <p>
                  <MathText text={ex.problem} />
                </p>
              }>
              <div className="mt-3 note-no-print">
                <button
                  type="button"
                  aria-expanded={isRevealed}
                  aria-controls={solutionId}
                  onClick={() => setRevealed((r) => ({ ...r, [idx]: !r[idx] }))}
                  className="inline-flex items-center gap-1.5 rounded-md border border-gold/60 bg-white px-3 py-2 text-sm font-semibold text-gold-ink hover:border-navy hover:text-navy transition-colors focus-visible:outline-2 focus-visible:outline-gold"
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true" className={isRevealed ? "rotate-90 transition-transform" : "transition-transform"}>
                    <path d="M9 6l6 6-6 6" />
                  </svg>
                  {isRevealed ? "Hide solution" : "Show solution"}
                </button>
              </div>
              <div id={solutionId} hidden={!isRevealed} className="mt-3">
                {isRevealed ? (
                  <>
                    <DerivationSteps title="Solution" steps={ex.solutionSteps} />
                    <AnswerLine>{ex.answer}</AnswerLine>
                  </>
                ) : null}
              </div>
            </SolvedExample>
          );
        })}
      </div>
    </NotePaper>
  );
}
