import { describe, expect, it } from "vitest";

import { YES_SAFE_GAP, inflate, overlaps, pickDodgePosition } from "@/lib/dodge";
import { seeded } from "@/lib/seeded";

const button = { width: 120, height: 56 };
const viewports = [
  { width: 375, height: 667 },
  { width: 390, height: 844 },
  { width: 1280, height: 800 },
];

describe("NO button dodging", () => {
  it("never lands on or right next to the YES button, and stays on screen", () => {
    for (const viewport of viewports) {
      const yes = { x: viewport.width / 2 - 130, y: viewport.height / 2, width: 120, height: 56 };
      const random = seeded(viewport.width);
      let current = { x: yes.x + 136, y: yes.y };
      for (let i = 0; i < 300; i++) {
        const next = pickDodgePosition({ viewport, button, current, avoid: yes, random });
        const landed = { ...next, ...button };
        expect(overlaps(landed, inflate(yes, YES_SAFE_GAP))).toBe(false);
        expect(next.x).toBeGreaterThanOrEqual(0);
        expect(next.y).toBeGreaterThanOrEqual(0);
        expect(next.x + button.width).toBeLessThanOrEqual(viewport.width);
        expect(next.y + button.height).toBeLessThanOrEqual(viewport.height);
        current = next;
      }
    }
  });

  it("still avoids YES when every random guess would hit it", () => {
    const viewport = { width: 375, height: 667 };
    const yes = { x: 0, y: 0, width: 375, height: 300 };
    const next = pickDodgePosition({
      viewport,
      button,
      current: { x: 100, y: 400 },
      avoid: yes,
      random: () => 0, // always guesses the top-left corner, inside YES
    });
    expect(overlaps({ ...next, ...button }, inflate(yes, YES_SAFE_GAP))).toBe(false);
  });
});
