// ─────────────────────────────────────────────────────────────────
// Analytics event helper
//
// Wraps window.gtag() with an SSR/no-gtag-yet guard, so every call
// site doesn't need to repeat `typeof window !== "undefined" &&
// window.gtag && ...`. This is the single place that talks to GA4
// directly — every tracked interaction in the app should go through
// trackEvent(), not call gtag() itself.
//
// Privacy note: events carry only anonymous content metadata (a page
// path, a chapter slug, a resource type, a result count) — never the
// words a student typed into search (lib/search-analytics.ts), and
// never a name, phone number or email. Every event sent must be
// described in the privacy notice (privacy-notice-accuracy.test.ts).
// The site has no contact or lead form: contact is by email link only.
// ─────────────────────────────────────────────────────────────────

type GtagFn = (
  command: "event",
  eventName: string,
  params?: Record<string, string | number | boolean>
) => void;

declare global {
  interface Window {
    gtag?: GtagFn;
  }
}

export function trackEvent(
  eventName: string,
  params?: Record<string, string | number | boolean>
): void {
  if (typeof window === "undefined" || typeof window.gtag !== "function") return;
  window.gtag("event", eventName, params);
}
