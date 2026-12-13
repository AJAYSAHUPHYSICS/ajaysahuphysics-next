"use client";

import { useEffect, useId, useRef, useState } from "react";
import Link from "next/link";
import type { Chapter } from "@/lib/chapters";

type Props = {
  chapters: Chapter[];
  resourceLabel: string;
  linkToChapterPage?: boolean;
  isAvailable?: (chapter: Chapter) => boolean;
  // Resource key on the chapter's resource sub-routes to jump straight to
  // (e.g. "pyq", "notes", "dpp", "formula-sheet"). When set, links go to
  // /class-11/slug/pyq instead of just /class-11/slug, landing directly on
  // that resource's own page instead of the chapter Overview. For PYQ, an
  // exam filter after a colon (e.g. "pyq:neet") becomes a `?exam=` query
  // param on the /pyq route instead of a path segment, since it's a view
  // filter on one dataset, not a distinct page.
  tabKey?: string;
};

function resourceHref(cls: "11" | "12", slug: string, tabKey?: string): string {
  const base = `/class-${cls}/${slug}`;
  if (!tabKey) return base;
  const [resource, filter] = tabKey.split(":");
  const path = `${base}/${resource}`;
  return filter ? `${path}?exam=${filter}` : path;
}

export default function ChapterGrid({
  chapters,
  resourceLabel,
  linkToChapterPage = false,
  isAvailable,
  tabKey,
}: Props) {
  const [selected, setSelected] = useState<Chapter | null>(null);
  // "Coming soon" dialog: a native <dialog> opened with showModal(), as in
  // GlobalSearch, so the browser handles the modal behaviour: focus moves
  // into the dialog, Tab stays inside it, the rest of the page is inert, and
  // Escape closes it. Focus then returns to the chapter card that opened it.
  const dialogRef = useRef<HTMLDialogElement>(null);
  const openerRef = useRef<HTMLElement | null>(null);
  const titleId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (selected && dialog && !dialog.open) dialog.showModal();
  }, [selected]);

  const close = () => dialogRef.current?.close();

  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {chapters.map((ch) => {
          const available = isAvailable ? isAvailable(ch) : linkToChapterPage;
          const cardInner = (
            <>
              <div className="flex items-start justify-between gap-3">
                <span className="font-display text-2xl text-gold-deep group-hover:text-gold-deep transition-colors">
                  {String(ch.number).padStart(2, "0")}
                </span>
                <span className="text-[10px] font-semibold uppercase tracking-wider text-navy/70 border border-navy/15 rounded-full px-2 py-0.5 shrink-0">
                  Class {ch.cls}
                </span>
              </div>
              <h3 className="mt-3 font-semibold text-navy leading-snug group-hover:text-gold-deep transition-colors">
                {ch.name}
              </h3>
              {available ? (
                <div className="mt-3 flex items-center gap-1.5 text-xs font-semibold text-gold-deep">
                  View {resourceLabel}
                  <svg
                    width="13"
                    height="13"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    aria-hidden="true"
                  >
                    <path d="M5 12h14m0 0l-5-5m5 5l-5 5" />
                  </svg>
                </div>
              ) : (
                <div className="mt-3 flex items-center gap-1.5 text-xs text-navy/70">
                  <svg
                    width="13"
                    height="13"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    aria-hidden="true"
                  >
                    <path d="M12 3v12m0 0l-4-4m4 4l4-4M5 21h14" />
                  </svg>
                  Coming soon
                </div>
              )}
            </>
          );

          const cardClass =
            "group text-left rounded-lg border border-navy/10 bg-white p-5 hover:border-gold hover:shadow-lg transition-all focus-visible:outline-2 focus-visible:outline-gold block";

          return available ? (
            <Link
              key={`${ch.cls}-${ch.slug}`}
              href={resourceHref(ch.cls, ch.slug, tabKey)}
              className={cardClass}
            >
              {cardInner}
            </Link>
          ) : (
            <button
              key={`${ch.cls}-${ch.slug}`}
              type="button"
              onClick={(e) => {
                openerRef.current = e.currentTarget;
                setSelected(ch);
              }}
              className={cardClass}
            >
              {cardInner}
            </button>
          );
        })}
      </div>

      <dialog
        ref={dialogRef}
        aria-labelledby={titleId}
        onClose={() => {
          setSelected(null);
          openerRef.current?.focus();
        }}
        onClick={(e) => {
          // A click on the backdrop (the <dialog> itself, outside the box) closes it.
          if (e.target === e.currentTarget) close();
        }}
        className="m-auto w-[calc(100%-2rem)] max-w-sm rounded-lg bg-white p-0 backdrop:bg-navy-deep/60"
      >
        {selected && (
          <div className="p-7 text-center">
            <span aria-hidden="true" className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-gold/15 text-gold-deep font-display text-xl mb-4">
              !
            </span>
            <h2 id={titleId} className="font-display text-xl text-navy">Coming soon</h2>
            <p className="mt-2 text-sm text-slate leading-relaxed">
              {resourceLabel} for <strong>{selected.name}</strong> is being
              prepared and will appear here once it has been reviewed.
            </p>
            <div className="mt-5 flex flex-col gap-2">
              <button
                type="button"
                onClick={close}
                className="text-sm text-slate hover:text-navy py-2"
              >
                Close
              </button>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
