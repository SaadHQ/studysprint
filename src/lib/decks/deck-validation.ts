export type DeckTitleValidation =
  | { success: true; value: string }
  | { success: false; error: string };

export function validateDeckTitle(title: unknown): DeckTitleValidation {
  if (typeof title !== "string") {
    return { success: false, error: "Enter a deck title." };
  }

  const value = title.trim();

  if (!value) {
    return { success: false, error: "Enter a deck title." };
  }

  if (value.length > 100) {
    return {
      success: false,
      error: "Deck titles must be 100 characters or fewer.",
    };
  }

  return { success: true, value };
}
