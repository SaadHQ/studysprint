import { describe, expect, it, vi } from "vitest";
import { createCard, listCards, type Card, type CardRepository } from "./card-service";

const card: Card = {
  id: "card-1",
  deck_id: "deck-1",
  front: "What is a cell?",
  back: "The basic unit of life.",
  box: 1,
  created_at: "2026-12-13T00:00:00.000Z",
  updated_at: "2026-12-13T00:00:00.000Z",
};

function makeRepository(): CardRepository {
  return {
    deckExists: vi.fn().mockResolvedValue(true),
    create: vi.fn().mockResolvedValue(card),
    list: vi.fn().mockResolvedValue([card]),
  };
}

describe("card services", () => {
  it("creates a trimmed card in box 1 and associates it with its deck", async () => {
    const repository = makeRepository();

    await expect(
      createCard("deck-1", "  What is a cell?  ", "  The basic unit of life.  ", repository),
    ).resolves.toEqual({ success: true, card });
    expect(repository.deckExists).toHaveBeenCalledWith("deck-1");
    expect(repository.create).toHaveBeenCalledWith({
      deck_id: "deck-1",
      front: "What is a cell?",
      back: "The basic unit of life.",
      box: 1,
    });
  });

  it("rejects a card for a nonexistent deck without saving", async () => {
    const repository = makeRepository();
    vi.mocked(repository.deckExists).mockResolvedValueOnce(false);

    await expect(createCard("missing-deck", "Question", "Answer", repository)).resolves.toEqual({
      success: false,
      message: "That deck does not exist.",
    });
    expect(repository.create).not.toHaveBeenCalled();
  });

  it("returns a safe failure when saving a card fails", async () => {
    const repository = makeRepository();
    vi.mocked(repository.create).mockRejectedValueOnce(new Error("private database detail"));

    await expect(createCard("deck-1", "Question", "Answer", repository)).resolves.toEqual({
      success: false,
      message: "Could not save your card. Please try again.",
    });
  });

  it("lists cards for the selected deck", async () => {
    const repository = makeRepository();

    await expect(listCards("deck-1", repository)).resolves.toEqual({
      success: true,
      cards: [card],
    });
    expect(repository.list).toHaveBeenCalledWith("deck-1");
  });

  it("returns a safe failure when loading cards fails", async () => {
    const repository = makeRepository();
    vi.mocked(repository.list).mockRejectedValueOnce(new Error("private database detail"));

    await expect(listCards("deck-1", repository)).resolves.toEqual({
      success: false,
      message: "Could not load cards. Please try again.",
    });
  });
});
