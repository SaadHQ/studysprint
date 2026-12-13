import type { Card } from "@/lib/cards/card-service";

export type StudyAnswer = "correct" | "wrong";

export type StudyRepository = {
  list: (deckId: string) => Promise<Card[]>;
  getCard: (deckId: string, cardId: string) => Promise<Card | null>;
  updateBox: (deckId: string, cardId: string, box: number) => Promise<Card | null>;
};

export type StudyCardsResult =
  | { success: true; cards: Card[] }
  | { success: false; message: string };

export type GradeCardResult =
  | { success: true; card: Card }
  | { success: false; message: string };

const loadError = "Could not load this study session. Please try again.";
const saveError = "Could not update your progress. Please try again.";

function isValidBox(box: unknown): box is number {
  return typeof box === "number" && Number.isInteger(box) && box >= 1 && box <= 5;
}

export function calculateNextBox(box: unknown, answer: unknown): number | null {
  if (!isValidBox(box) || (answer !== "correct" && answer !== "wrong")) return null;
  if (answer === "wrong") return 1;
  return Math.min(box + 1, 5);
}

export function orderStudyCards(cards: Card[]): Card[] {
  return [...cards].sort((left, right) =>
    left.box - right.box ||
    Date.parse(left.created_at) - Date.parse(right.created_at) ||
    left.id.localeCompare(right.id),
  );
}

export async function loadStudyCards(
  deckId: string,
  repository: StudyRepository,
): Promise<StudyCardsResult> {
  try {
    const cards = await repository.list(deckId);
    if (cards.some((card) => card.deck_id !== deckId || !isValidBox(card.box))) {
      return { success: false, message: loadError };
    }
    return { success: true, cards: orderStudyCards(cards) };
  } catch {
    return { success: false, message: loadError };
  }
}

export async function gradeStudyCard(
  deckId: unknown,
  cardId: unknown,
  answer: unknown,
  repository: StudyRepository,
): Promise<GradeCardResult> {
  if (
    typeof deckId !== "string" || !deckId ||
    typeof cardId !== "string" || !cardId ||
    (answer !== "correct" && answer !== "wrong")
  ) {
    return { success: false, message: saveError };
  }

  try {
    const current = await repository.getCard(deckId, cardId);
    if (!current || current.id !== cardId || current.deck_id !== deckId) {
      return { success: false, message: saveError };
    }

    const box = calculateNextBox(current.box, answer);
    if (box === null) return { success: false, message: saveError };

    const updated = await repository.updateBox(deckId, cardId, box);
    if (!updated || updated.id !== cardId || updated.deck_id !== deckId || updated.box !== box) {
      return { success: false, message: saveError };
    }
    return { success: true, card: updated };
  } catch {
    return { success: false, message: saveError };
  }
}
