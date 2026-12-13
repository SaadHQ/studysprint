"use server";

import { revalidatePath } from "next/cache";
import { createDeck } from "@/lib/decks/deck-service";
import type { CreateDeckResult } from "@/lib/decks/deck-service";
import { supabaseDeckRepository } from "@/lib/decks/supabase-deck-repository";
import { createCard } from "@/lib/cards/card-service";
import type { CreateCardResult } from "@/lib/cards/card-service";
import { supabaseCardRepository } from "@/lib/cards/supabase-card-repository";
import { gradeStudyCard } from "@/lib/study/study-service";
import type { GradeCardResult } from "@/lib/study/study-service";
import { supabaseStudyRepository } from "@/lib/study/supabase-study-repository";

export type CreateDeckActionState =
  | { status: "idle" }
  | { status: "error"; fieldError?: string; message?: string }
  | { status: "success"; message: string };

export type CreateCardActionState =
  | { status: "idle" }
  | { status: "error"; fieldErrors?: Partial<Record<"front" | "back", string>>; message?: string }
  | { status: "success"; message: string };

export async function createDeckAction(
  _previousState: CreateDeckActionState,
  formData: FormData,
): Promise<CreateDeckActionState> {
  const title = formData.get("title");
  const result: CreateDeckResult = await createDeck(
    title,
    supabaseDeckRepository,
  );

  if (!result.success) {
    if ("fieldError" in result) {
      return { status: "error", fieldError: result.fieldError };
    }

    return {
      status: "error",
      message: result.message,
    };
  }

  revalidatePath("/");
  return { status: "success", message: "Deck created." };
}

export async function createCardAction(
  _previousState: CreateCardActionState,
  formData: FormData,
): Promise<CreateCardActionState> {
  const result: CreateCardResult = await createCard(
    formData.get("deckId"),
    formData.get("front"),
    formData.get("back"),
    supabaseCardRepository,
  );

  if (!result.success) {
    if ("fieldErrors" in result) {
      return { status: "error", fieldErrors: result.fieldErrors };
    }
    return { status: "error", message: result.message };
  }

  revalidatePath(`/decks/${result.card.deck_id}`);
  return { status: "success", message: "Card created." };
}

export async function gradeCardAction(
  deckId: unknown,
  cardId: unknown,
  answer: unknown,
): Promise<GradeCardResult> {
  const result = await gradeStudyCard(deckId, cardId, answer, supabaseStudyRepository);
  if (result.success) {
    revalidatePath(`/decks/${result.card.deck_id}`);
    revalidatePath(`/decks/${result.card.deck_id}/study`);
  }
  return result;
}
