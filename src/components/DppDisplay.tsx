"use client";

import { useState } from "react";
import type { ChapterDpp } from "@/lib/dpp/kinematics";
import AddMistakeButton from "./AddMistakeButton";
import TimedPracticeSession, { type TimedQuestion } from "./TimedPracticeSession";
import { NotePaper } from "./notes";

const letter = (i: number) => String.fromCharCode(65 + i);

export default function DppDisplay({ dpp, slug }: { dpp: ChapterDpp; slug: string }) {
  const [revealed, setRevealed] = useState<Record<number, boolean>>({});
  const [selected, setSelected] = useState<Record<number, number>>({});
  const [mode, setMode] = useState<"normal" | "timed">("normal");

  const toggleReveal = (n: number) =>
    setRevealed((r) => ({ ...r, [n]: !r[n] }));

  if (mode === "timed") {
    const timedQuestions: TimedQuestion[] = dpp.questions.map((q) => ({
      key: String(q.number),
      tag: `Q${q.number}`,
      question: q.question,
      options: q.options,
      correctIndex: q.correctIndex,
      solution: q.solution,
    }));
    return (
      <TimedPracticeSession
        questions={timedQuestions}
        chapterName={dpp.chapterName}
        resourceLabel="Practice Questions"
        onExit={() => setMode("normal")}
      />
    );
  }

  // Notebook style matched to the reference notes: orange-barred "Q1.",
  // (A)–(D) options, green "Sol." and a green "Ans:" box. Questions,
  // options, answer key and numbering are rendered unchanged.
  return (
    <NotePaper>
      <div className="flex items-center justify-between flex-wrap gap-3 mb-6">
        <p>
          {dpp.questions.length} questions on {dpp.chapterName}. Try each one
          before checking the answer.
        </p>
        <button
          type="button"
          onClick={() => setMode("timed")}
          className="shrink-0 font-sans text-xs font-semibold text-white bg-navy hover:bg-navy-light transition-colors rounded-md px-3 py-1.5 focus-visible:outline-2 focus-visible:outline-gold"
        >
          Start Timed Practice
        </button>
      </div>
      <div className="space-y-9">
        {dpp.questions.map((q) => {
          const isRevealed = !!revealed[q.number];
          const chosen = selected[q.number];
          return (
            <div key={q.number} className="note-question">
              <div className="flex gap-2.5">
                <span className="font-hand note-qno text-[1.75rem] leading-[var(--note-line)] shrink-0">
                  Q{q.number}.
                </span>
                <p className="text-[var(--note-strong)]">{q.question}</p>
              </div>

              <div className="mt-2 grid grid-cols-1 sm:grid-cols-2 gap-2">
                {q.options.map((opt, i) => {
                  const isCorrect = i === q.correctIndex;
                  const isChosen = chosen === i;
                  let style =
                    "border-[var(--note-text)]/25 bg-white/40 text-[var(--note-text)] hover:border-[var(--note-orange)]";
                  if (isRevealed && isCorrect) {
                    style = "border-green-700 bg-[var(--note-ans-bg)] text-green-900";
                  } else if (isRevealed && isChosen && !isCorrect) {
                    style = "border-red-500 bg-red-50 text-red-800";
                  } else if (isChosen) {
                    style = "border-navy bg-white/60 text-navy";
                  }
                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => {
                        setSelected((s) => ({ ...s, [q.number]: i }));
                        setRevealed((r) => ({ ...r, [q.number]: true }));
                      }}
                      className={`flex gap-2 text-left rounded-md border-[1.5px] px-3 py-1 leading-snug transition-colors focus-visible:outline-2 focus-visible:outline-gold ${style}`}
                    >
                      <span className="font-bold shrink-0">({letter(i)})</span>
                      <span className="min-w-0">{opt}</span>
                    </button>
                  );
                })}
              </div>

              {isRevealed ? (
                <div className="mt-3">
                  <p>
                    <span className="font-hand note-sol text-[1.6rem] mr-1.5">Sol.</span>
                    {q.solution}
                  </p>
                  <p className="mt-2">
                    <span className="note-answer">
                      Ans: ({letter(q.correctIndex)}) {q.options[q.correctIndex]}
                    </span>
                  </p>
                  <AddMistakeButton
                    cls={dpp.className}
                    slug={slug}
                    chapterName={dpp.chapterName}
                    resourceType="dpp"
                    questionId={String(q.number)}
                  />
                </div>
              ) : (
                <div className="mt-2">
                  <button
                    type="button"
                    onClick={() => toggleReveal(q.number)}
                    className="font-bold note-sol underline underline-offset-4 hover:text-navy transition-colors focus-visible:outline-2 focus-visible:outline-gold rounded"
                  >
                    Show answer
                  </button>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </NotePaper>
  );
}
