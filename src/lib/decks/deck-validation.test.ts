import { describe, expect, it } from "vitest";
import { validateDeckTitle } from "./deck-validation";

describe("validateDeckTitle", () => {
  it("trims and accepts a nonblank title", () => {
    expect(validateDeckTitle("  Biology  ")).toEqual({
      success: true,
      value: "Biology",
    });
  });

  it("accepts a title at the 100 character limit", () => {
    expect(validateDeckTitle("a".repeat(100))).toEqual({
      success: true,
      value: "a".repeat(100),
    });
  });

  it.each([undefined, null, "", "   ", 42])(
    "rejects a missing, non-string, or blank title: %s",
    (title) => {
      expect(validateDeckTitle(title)).toEqual({
        success: false,
        error: "Enter a deck title.",
      });
    },
  );

  it("rejects titles longer than 100 characters after trimming", () => {
    expect(validateDeckTitle(`${"a".repeat(101)} `)).toEqual({
      success: false,
      error: "Deck titles must be 100 characters or fewer.",
    });
  });
});
