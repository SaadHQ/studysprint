import { describe, expect, it } from "vitest";
import { validateCard } from "./card-validation";

describe("validateCard", () => {
  it("trims and accepts nonblank front and back text", () => {
    expect(validateCard("  What is a cell?  ", "  The basic unit of life.  ")).toEqual({
      success: true,
      value: { front: "What is a cell?", back: "The basic unit of life." },
    });
  });

  it.each([
    [undefined, "Answer", "front"],
    [null, "Answer", "front"],
    ["   ", "Answer", "front"],
    ["Question", undefined, "back"],
    ["Question", null, "back"],
    ["Question", "   ", "back"],
  ])("rejects a missing or blank %s side", (front, back, field) => {
    const validation = validateCard(front, back);

    expect(validation.success).toBe(false);
    if (!validation.success) {
      expect(validation.fieldErrors).toHaveProperty(field);
    }
  });

  it("accepts front and back independently at 200 characters", () => {
    expect(validateCard("f".repeat(200), "b".repeat(200))).toEqual({
      success: true,
      value: { front: "f".repeat(200), back: "b".repeat(200) },
    });
  });

  it.each([
    ["f".repeat(201), "Answer", "front"],
    ["Question", "b".repeat(201), "back"],
  ])("rejects an over-limit %s side", (front, back, field) => {
    const validation = validateCard(front, back);

    expect(validation.success).toBe(false);
    if (!validation.success) {
      expect(validation.fieldErrors).toHaveProperty(field);
    }
  });
});
