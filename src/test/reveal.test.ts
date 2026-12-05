import { describe, expect, it } from "vitest";
import { arcProgressFromPoint, peelWeight } from "@/lib/reveal";

describe("Mustang cover reveal", () => {
  it("maps both endpoints of the circular guide to the full progress range", () => {
    const startAngle = (-68 * Math.PI) / 180;
    const endAngle = (68 * Math.PI) / 180;

    expect(
      arcProgressFromPoint(6 + 72 * Math.cos(startAngle), 80 + 72 * Math.sin(startAngle)),
    ).toBeCloseTo(0, 10);
    expect(
      arcProgressFromPoint(6 + 72 * Math.cos(endAngle), 80 + 72 * Math.sin(endAngle)),
    ).toBeCloseTo(1, 10);
  });

  it("clamps pointer progress outside the guide to the covered and revealed limits", () => {
    const beforeStart = (-120 * Math.PI) / 180;
    const afterEnd = (120 * Math.PI) / 180;
    expect(
      arcProgressFromPoint(6 + 72 * Math.cos(beforeStart), 80 + 72 * Math.sin(beforeStart)),
    ).toBe(0);
    expect(
      arcProgressFromPoint(6 + 72 * Math.cos(afterEnd), 80 + 72 * Math.sin(afterEnd)),
    ).toBe(1);
  });

  it("releases the front before the rear and fully releases by completion", () => {
    expect(peelWeight(0, 0)).toBe(0);
    expect(peelWeight(0.2, 0)).toBe(1);
    expect(peelWeight(0.4, 0.6)).toBe(0);
    expect(peelWeight(0.7, 0.6)).toBeGreaterThan(0);
    expect(peelWeight(1, 1)).toBe(1);
  });
});