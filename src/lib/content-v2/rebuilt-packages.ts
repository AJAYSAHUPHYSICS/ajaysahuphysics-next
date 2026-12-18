import { isRebuiltResourcePublic, type RebuiltResource } from "@/lib/content-policy/publication";
import { ATLAS_PROVISIONAL_PACKAGES } from "@/content/atlas";
import { formulaSheetPublicationGaps, provisionalPublicationErrors, validateChapterPackage, type ChapterPackage } from "./chapter-package";

// ─────────────────────────────────────────────────────────────────
// Rebuilt content packages, by existing route slug (server-side only).
//
// This repository is public: a package file added here is public by design.
// Unpublished drafts stay in the private store outside the repository.
//
// Two publication tiers:
//   - "published": every block carries a named, dated, independent approval
//     (validateChapterPackage at status "published").
//   - "provisional" (PROVISIONAL / BETA; owner authorisation 2026-12-18):
//     AI-assisted and AI-reviewed content, shown under a visible label that
//     human academic review is pending. It must claim no approval and carry
//     no PYQs (provisionalPublicationErrors). The 30 Project Atlas chapters
//     (src/content/atlas, exported from the private library) are in this tier.
//
// A package is served for a chapter resource only when ALL gates pass:
//   1. its publication switch is on (REBUILT_PUBLICATION);
//   2. the package status is "published" or "provisional";
//   3. the validator for that status reports no errors;
//   4. the package actually has valid content for that resource.
// Any exception while checking counts as a failure (fail closed).
// ─────────────────────────────────────────────────────────────────

export const REBUILT_PACKAGES: Readonly<Record<string, ChapterPackage>> = ATLAS_PROVISIONAL_PACKAGES;

/** Does the package contain valid content to show for this resource? */
export function packageHasResource(pkg: ChapterPackage, resource: RebuiltResource): boolean {
  switch (resource) {
    case "notes":
      return Array.isArray(pkg.notes) && pkg.notes.length > 0;
    case "short-notes":
      return Array.isArray(pkg.shortNotes) && pkg.shortNotes.length > 0;
    case "dpp":
      return Array.isArray(pkg.dpp) && pkg.dpp.length > 0;
    case "formula-sheet":
      return Array.isArray(pkg.formulaSheet) && pkg.formulaSheet.length > 0 && formulaSheetPublicationGaps(pkg).length === 0;
    default:
      return false;
  }
}

/** Validator result per package object (packages are immutable module data; the build checks them many times). */
const validity = new WeakMap<ChapterPackage, boolean>();

function passesStatusRules(pkg: ChapterPackage): boolean {
  const cached = validity.get(pkg);
  if (cached !== undefined) return cached;
  const ok =
    pkg.status === "published"
      ? validateChapterPackage(pkg).length === 0
      : pkg.status === "provisional"
        ? provisionalPublicationErrors(pkg).length === 0
        : false;
  validity.set(pkg, ok);
  return ok;
}

/** Gates 2–4 for a package. Fails closed: malformed data or any thrown error means "not servable". */
export function isPackageServable(pkg: ChapterPackage | undefined | null, resource: RebuiltResource): boolean {
  if (!pkg) return false;
  try {
    return passesStatusRules(pkg) && packageHasResource(pkg, resource);
  } catch {
    return false;
  }
}

/** Whether a package is a PROVISIONAL / BETA edition (pages must show the provisional label). */
export function isProvisionalPackage(pkg: ChapterPackage): boolean {
  return pkg.status === "provisional";
}
/** All four gates, with the switch and package supplied explicitly (pure; used by tests and by the live lookup). */
export function resolveServablePackage(
  switchOn: boolean,
  pkg: ChapterPackage | undefined | null,
  resource: RebuiltResource
): ChapterPackage | null {
  if (switchOn !== true) return null;
  return pkg && isPackageServable(pkg, resource) ? pkg : null;
}

/** The package to render for a chapter resource, or null (all four gates, live switches and registry). */
export function getServableRebuiltPackage(resource: RebuiltResource, slug: string): ChapterPackage | null {
  return resolveServablePackage(isRebuiltResourcePublic(resource, slug), REBUILT_PACKAGES[slug], resource);
}
