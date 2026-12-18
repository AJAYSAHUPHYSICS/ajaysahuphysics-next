import type { ChapterShortNotes } from "@/lib/notes/kinematics-short";
import { slugify } from "@/lib/slugify";
import { estimateReadingMinutes } from "@/lib/reading-time";
import ReadingTimeBadge from "./ReadingTimeBadge";
import TableOfContents from "./TableOfContents";
import { NotePaper, KeyPoints } from "./notes";

/**
 * Short notes as a page of revision cards in the classroom-notebook
 * style. Server component. Each group → a dashed-gold revision card with
 * a handwritten heading; points → gold-pen bullets (body font, so the
 * Unicode formulas inside points stay readable and selectable).
 */
export default function ShortNotesDisplay({
  notes,
}: {
  notes: ChapterShortNotes;
}) {
  const minutes = estimateReadingMinutes(
    notes.groups.flatMap((g) => g.points)
  );
  const tocItems = notes.groups.map((g) => ({
    id: slugify(g.heading),
    label: g.heading,
  }));

  return (
    <NotePaper>
      <div className="mb-4">
        <ReadingTimeBadge minutes={minutes} />
      </div>

      <p className="text-[0.95rem] mb-6">
        Condensed revision points for {notes.chapterName} — for quick
        recall before exams, not a substitute for the full notes.
      </p>

      <TableOfContents items={tocItems} />

      <div className="grid gap-5 lg:grid-cols-2">
        {notes.groups.map((group) => {
          const id = slugify(group.heading);
          return (
            <section
              key={group.heading}
              id={id}
              aria-labelledby={`${id}-h`}
              data-kind="revision"
              className="note-callout scroll-mt-24 px-4 py-4 sm:px-5"
            >
              <h3 id={`${id}-h`} className="note-heading-rule font-hand text-[1.8rem] leading-[1.2] text-navy mb-2">
                {group.heading}
              </h3>
              <KeyPoints points={group.points} dense />
            </section>
          );
        })}
      </div>
    </NotePaper>
  );
}
