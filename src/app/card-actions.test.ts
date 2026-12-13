import { beforeEach, describe, expect, it, vi } from "vitest";

const { createCardMock, revalidatePathMock } = vi.hoisted(() => ({
  createCardMock: vi.fn(),
  revalidatePathMock: vi.fn(),
}));

vi.mock("@/lib/cards/card-service", () => ({ createCard: createCardMock }));
vi.mock("@/lib/cards/supabase-card-repository", () => ({
  supabaseCardRepository: { deckExists: vi.fn(), create: vi.fn(), list: vi.fn() },
}));
vi.mock("next/cache", () => ({ revalidatePath: revalidatePathMock }));

import { createCardAction } from "./actions";
import { supabaseCardRepository } from "@/lib/cards/supabase-card-repository";

describe("createCardAction", () => {
  beforeEach(() => vi.clearAllMocks());

  it("returns validation errors for the corresponding fields without revalidating", async () => {
    createCardMock.mockResolvedValueOnce({
      success: false,
      fieldErrors: {
        front: "Enter a question.",
        back: "Answers must be 200 characters or fewer.",
      },
    });
    const formData = new FormData();
    formData.set("deckId", "deck-1");
    formData.set("front", " ");
    formData.set("back", "b".repeat(201));

    await expect(createCardAction({ status: "idle" }, formData)).resolves.toEqual({
      status: "error",
      fieldErrors: {
        front: "Enter a question.",
        back: "Answers must be 200 characters or fewer.",
      },
    });
    expect(createCardMock).toHaveBeenCalledWith(
      "deck-1",
      " ",
      "b".repeat(201),
      supabaseCardRepository,
    );
    expect(revalidatePathMock).not.toHaveBeenCalled();
  });

  it("creates successfully and revalidates the deck detail page", async () => {
    createCardMock.mockResolvedValueOnce({
      success: true,
      card: {
        id: "card-1",
        deck_id: "deck-1",
        front: "Question",
        back: "Answer",
        box: 1,
        created_at: "2026-12-13T00:00:00.000Z",
        updated_at: "2026-12-13T00:00:00.000Z",
      },
    });
    const formData = new FormData();
    formData.set("deckId", "deck-1");
    formData.set("front", "Question");
    formData.set("back", "Answer");

    await expect(createCardAction({ status: "idle" }, formData)).resolves.toEqual({
      status: "success",
      message: "Card created.",
    });
    expect(createCardMock).toHaveBeenCalledWith(
      "deck-1",
      "Question",
      "Answer",
      supabaseCardRepository,
    );
    expect(revalidatePathMock).toHaveBeenCalledWith("/decks/deck-1");
  });
});
