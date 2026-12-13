import {
  createSupabaseServerClient,
  logSupabaseError,
} from "@/lib/supabase/server";
import type { Deck, DeckRepository } from "./deck-service";

export const supabaseDeckRepository: DeckRepository = {
  async create(title): Promise<Deck> {
    const { data, error } = await createSupabaseServerClient()
      .from("decks")
      .insert({ title })
      .select("id, title, created_at")
      .single();

    if (error) {
      logSupabaseError("decks.create", error);
      throw error;
    }

    if (!data) {
      const missingDataError = new Error("Deck insert returned no record.");
      logSupabaseError("decks.create", {
        code: "EMPTY_RESULT",
        message: missingDataError.message,
      });
      throw missingDataError;
    }

    return data;
  },

  async list(): Promise<Deck[]> {
    const { data, error } = await createSupabaseServerClient()
      .from("decks")
      .select("id, title, created_at")
      .order("created_at", { ascending: true })
      .order("id", { ascending: true });

    if (error) {
      logSupabaseError("decks.list", error);
      throw error;
    }

    return data ?? [];
  },
};

export async function getDeckById(id: string): Promise<Deck | null> {
  const { data, error } = await createSupabaseServerClient()
    .from("decks")
    .select("id, title, created_at")
    .eq("id", id)
    .maybeSingle();

  if (error) {
    logSupabaseError("decks.getById", error);
    throw error;
  }

  return data;
}
