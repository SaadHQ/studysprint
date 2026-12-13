export type CardFieldErrors = Partial<Record<"front" | "back", string>>;

export type CardValidation =
  | { success: true; value: { front: string; back: string } }
  | { success: false; fieldErrors: CardFieldErrors };

export function validateCard(front: unknown, back: unknown): CardValidation {
  const fieldErrors: CardFieldErrors = {};
  const values: { front?: string; back?: string } = {};

  for (const [field, input] of [["front", front], ["back", back]] as const) {
    if (typeof input !== "string" || !input.trim()) {
      fieldErrors[field] = field === "front" ? "Enter a question." : "Enter an answer.";
      continue;
    }

    const value = input.trim();
    if (value.length > 200) {
      fieldErrors[field] = `${field === "front" ? "Questions" : "Answers"} must be 200 characters or fewer.`;
      continue;
    }

    values[field] = value;
  }

  if (Object.keys(fieldErrors).length > 0) return { success: false, fieldErrors };

  return { success: true, value: { front: values.front!, back: values.back! } };
}
