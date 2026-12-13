"use server";

import { revalidatePath } from "next/cache";
import { createDeck } from "@/lib/decks/deck-service";
import type { CreateDeckResult } from "@/lib/decks/deck-service";
import { supabaseDeckRepository } from "@/lib/decks/supabase-deck-repository";

export type CreateDeckActionState =
  | { status: "idle" }
  | { status: "error"; fieldError?: string; message?: string }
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
