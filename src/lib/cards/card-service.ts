import { validateCard, type CardFieldErrors } from "./card-validation";

export type Card = {
  id: string;
  deck_id: string;
  front: string;
  back: string;
  box: number;
  created_at: string;
  updated_at: string;
};

export type NewCard = Pick<Card, "deck_id" | "front" | "back"> & { box: 1 };

export type CardRepository = {
  deckExists: (deckId: string) => Promise<boolean>;
  create: (card: NewCard) => Promise<Card>;
  list: (deckId: string) => Promise<Card[]>;
};

export type CreateCardResult =
  | { success: true; card: Card }
  | { success: false; fieldErrors: CardFieldErrors }
  | { success: false; message: string };

export type ListCardsResult =
  | { success: true; cards: Card[] }
  | { success: false; message: string };

export async function createCard(
  deckId: unknown,
  front: unknown,
  back: unknown,
  repository: CardRepository,
): Promise<CreateCardResult> {
  const validation = validateCard(front, back);
  if (!validation.success) return { success: false, fieldErrors: validation.fieldErrors };
  if (typeof deckId !== "string" || !deckId.trim()) {
    return { success: false, message: "That deck does not exist." };
  }

  try {
    if (!(await repository.deckExists(deckId))) {
      return { success: false, message: "That deck does not exist." };
    }

    const card = await repository.create({
      deck_id: deckId,
      front: validation.value.front,
      back: validation.value.back,
      box: 1,
    });
    return { success: true, card };
  } catch {
    return { success: false, message: "Could not save your card. Please try again." };
  }
}

export async function listCards(deckId: string, repository: CardRepository): Promise<ListCardsResult> {
  try {
    return { success: true, cards: await repository.list(deckId) };
  } catch {
    return { success: false, message: "Could not load cards. Please try again." };
  }
}
