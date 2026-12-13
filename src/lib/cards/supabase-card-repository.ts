import { createSupabaseServerClient, logSupabaseError } from "@/lib/supabase/server";
import type { Card, CardRepository, NewCard } from "./card-service";

export const supabaseCardRepository: CardRepository = {
  async deckExists(deckId): Promise<boolean> {
    const { data, error } = await createSupabaseServerClient()
      .from("decks").select("id").eq("id", deckId).maybeSingle();
    if (error) {
      logSupabaseError("cards.deckExists", error);
      throw error;
    }
    return data !== null;
  },

  async create(card: NewCard): Promise<Card> {
    const { data, error } = await createSupabaseServerClient()
      .from("cards")
      .insert(card)
      .select("id, deck_id, front, back, box, created_at, updated_at")
      .single();
    if (error) {
      logSupabaseError("cards.create", error);
      throw error;
    }
    if (!data) {
      const missingDataError = new Error("Card insert returned no record.");
      logSupabaseError("cards.create", { code: "EMPTY_RESULT", message: missingDataError.message });
      throw missingDataError;
    }
    return data;
  },

  async list(deckId): Promise<Card[]> {
    const { data, error } = await createSupabaseServerClient()
      .from("cards")
      .select("id, deck_id, front, back, box, created_at, updated_at")
      .eq("deck_id", deckId)
      .order("box", { ascending: true })
      .order("created_at", { ascending: true })
      .order("id", { ascending: true });
    if (error) {
      logSupabaseError("cards.list", error);
      throw error;
    }
    return data ?? [];
  },
};
