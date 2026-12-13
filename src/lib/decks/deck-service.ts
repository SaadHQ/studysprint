import { validateDeckTitle } from "./deck-validation";

export type Deck = {
  id: string;
  title: string;
  created_at: string;
};

export type DeckRepository = {
  create: (title: string) => Promise<Deck>;
  list: () => Promise<Deck[]>;
};

export type CreateDeckResult =
  | { success: true; deck: Deck }
  | { success: false; fieldError: string }
  | { success: false; message: string };

export type ListDecksResult =
  | { success: true; decks: Deck[] }
  | { success: false; message: string };

export async function createDeck(
  title: unknown,
  repository: DeckRepository,
): Promise<CreateDeckResult> {
  const validation = validateDeckTitle(title);

  if (!validation.success) {
    return { success: false, fieldError: validation.error };
  }

  try {
    const deck = await repository.create(validation.value);
    return { success: true, deck };
  } catch {
    return {
      success: false,
      message: "Could not save your deck. Please try again.",
    };
  }
}

export async function listDecks(
  repository: DeckRepository,
): Promise<ListDecksResult> {
  try {
    const decks = await repository.list();
    return { success: true, decks };
  } catch {
    return {
      success: false,
      message: "Could not load your decks. Please try again.",
    };
  }
}
