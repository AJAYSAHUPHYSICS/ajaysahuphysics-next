import type { ChapterShortNotes } from "@/lib/notes/kinematics-short";
import { slugify } from "@/lib/slugify";
import { estimateReadingMinutes } from "@/lib/reading-time";
import ReadingTimeBadge from "./ReadingTimeBadge";
import TableOfContents from "./TableOfContents";
import { NotePaper, KeyPoints } from "./notes";

/**
 * Short notes as a page of revision cards in the classroom-notebook
 * style. Server component. Each group → a dashed red-pen box with a red
 * handwritten heading; points → ink-dot bullets in the blue-ink body font
 * (Unicode formulas inside points stay real, selectable text).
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

      <p className="mb-6">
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
              className="note-box scroll-mt-24 px-4 py-4 sm:px-5"
            >
              <h3 id={`${id}-h`} className="note-heading-rule note-topic font-hand text-[1.9rem] leading-[1.2] mb-2">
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
