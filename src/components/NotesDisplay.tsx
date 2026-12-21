import type { ChapterNotes } from "@/lib/notes/kinematics";
import { slugify } from "@/lib/slugify";
import { estimateReadingMinutes } from "@/lib/reading-time";
import ReadingTimeBadge from "./ReadingTimeBadge";
import TableOfContents from "./TableOfContents";
import { NotePaper, TopicHeading, PartDivider, FormulaBox, KeyPoints, MathText, FigureFrame } from "./notes";

/**
 * Full chapter notes in the handwritten classroom-notebook style.
 * Server component. Data mapping (no content is added or rewritten):
 *   intro            → opening paragraph under a handwritten "Overview" label
 *   section.heading  → TopicHeading (h3; h4 once a part divider has started)
 *   heading-only     → PartDivider (toLegacyNotes emits these for package parts)
 *   section.body     → paragraph
 *   section.formula  → FormulaBox (label + selectable Unicode expression)
 *   section.bullets  → KeyPoints
 */
export default function NotesDisplay({ notes }: { notes: ChapterNotes }) {
  let figureNo = 0;
  const minutes = estimateReadingMinutes(
    notes.intro,
    notes.sections.map((s) => s.body ?? ""),
    notes.sections.flatMap((s) => s.bullets ?? [])
  );
  const tocItems = notes.sections.map((s) => ({
    id: slugify(s.heading),
    label: s.heading,
  }));

  const isDivider = (s: ChapterNotes["sections"][number]) =>
    !s.body && !s.bullets?.length && !s.formula?.length && !s.figures?.length;
  const firstDivider = notes.sections.findIndex(isDivider);

  return (
    <NotePaper>
      <div className="mb-4">
        <ReadingTimeBadge minutes={minutes} />
      </div>

      <div className="mb-7">
        <p className="font-hand text-[1.6rem] leading-none text-gold-ink mb-1.5" aria-hidden="true">
          Overview
        </p>
        <p>
          <MathText text={notes.intro} />
        </p>
      </div>

      <TableOfContents items={tocItems} />

      <div className="space-y-10">
        {notes.sections.map((section, i) => {
          // Figures are numbered in reading order across the chapter.
          const id = slugify(section.heading);
          if (isDivider(section)) {
            return (
              <PartDivider key={section.heading} id={id}>
                {section.heading}
              </PartDivider>
            );
          }
          const level = firstDivider !== -1 && i > firstDivider ? 4 : 3;
          return (
            <section key={section.heading} id={id} aria-labelledby={`${id}-h`} className="scroll-mt-24">
              <TopicHeading id={`${id}-h`} level={level}>
                {section.heading}
              </TopicHeading>
              {section.body && (
                <p className="mb-3">
                  <MathText text={section.body} />
                </p>
              )}
              {section.figures?.map((f) => {
                figureNo += 1;
                return (
                  <FigureFrame key={f.src} number={figureNo} caption={f.caption}>
                    {/* Static export with unoptimised images: a plain <img> is what next/image would emit. */}
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={f.src} alt={f.alt} loading="lazy" decoding="async" />
                  </FigureFrame>
                );
              })}
              {section.formula && <FormulaBox formulas={section.formula} />}
              {section.bullets && <KeyPoints points={section.bullets} />}
            </section>
          );
        })}
      </div>
    </NotePaper>
  );
}
