import { createSupabaseServerClient, logSupabaseError } from "@/lib/supabase/server";
import type { Card } from "@/lib/cards/card-service";
import type { StudyRepository } from "./study-service";

const cardColumns = "id, deck_id, front, back, box, created_at, updated_at";

export const supabaseStudyRepository: StudyRepository = {
  async list(deckId): Promise<Card[]> {
    const { data, error } = await createSupabaseServerClient()
      .from("cards")
      .select(cardColumns)
      .eq("deck_id", deckId)
      .order("box", { ascending: true })
      .order("created_at", { ascending: true })
      .order("id", { ascending: true });

    if (error) {
      logSupabaseError("study.list", error);
      throw error;
    }
    return data ?? [];
  },

  async getCard(deckId, cardId): Promise<Card | null> {
    const { data, error } = await createSupabaseServerClient()
      .from("cards")
      .select(cardColumns)
      .eq("deck_id", deckId)
      .eq("id", cardId)
      .maybeSingle();

    if (error) {
      logSupabaseError("study.getCard", error);
      throw error;
    }
    return data;
  },

  async updateBox(deckId, cardId, box): Promise<Card | null> {
    const { data, error } = await createSupabaseServerClient()
      .from("cards")
      .update({ box })
      .eq("deck_id", deckId)
      .eq("id", cardId)
      .select(cardColumns)
      .maybeSingle();

    if (error) {
      logSupabaseError("study.updateBox", error);
      throw error;
    }
    return data;
  },
};
