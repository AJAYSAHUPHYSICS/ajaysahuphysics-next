import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

// Regression test for horizontal page scrolling on phones (found 2026-11-20 on
// every live chapter and resource page: +530 to +620 px at 320–412 px wide).
// The resource bar is a horizontal scroll container. Its "coming soon" items
// carry an sr-only label (position: absolute). If the nav is not itself
// positioned, those labels use an ancestor outside the scroll container as
// their containing block, escape its clipping and widen the whole page.
// Verified in headless Chrome: with `relative`, page overflow is 0 and the
// bar still scrolls to its last item.
const src = readFileSync(path.resolve(__dirname, "..", "..", "components", "ResourceNav.tsx"), "utf8");

describe("chapter resource bar never widens the page", () => {
  it("the scroll container is the containing block of its absolutely positioned labels", () => {
    const navClass = /<nav[\s\S]*?className="([^"]*)"/.exec(src)?.[1] ?? "";
    expect(navClass.split(/\s+/)).toContain("overflow-x-auto");
    expect(navClass.split(/\s+/)).toContain("relative");
  });

  it("unavailable resources look disabled and say so in visible text", () => {
    const disabled = /if \(!item\.href\) \{([\s\S]*?)\n        \}/.exec(src)?.[1] ?? "";
    expect(disabled).toContain('aria-disabled="true"');
    // Visible to everyone (not only a tooltip or sr-only text)...
    expect(disabled).toMatch(/>Coming soon</);
    // ...muted and outlined, not the enabled links' colour...
    expect(disabled).toContain("border-dashed");
    expect(disabled).not.toContain("text-navy/70");
    // ...and not a link or a tab stop.
    expect(disabled).not.toMatch(/<Link|href=|tabIndex|onClick/);
  });
});
