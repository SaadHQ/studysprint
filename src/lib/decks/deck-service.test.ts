import { describe, expect, it, vi } from "vitest";
import { createDeck, listDecks, type DeckRepository } from "./deck-service";

const deck = {
  id: "deck-1",
  title: "Biology",
  created_at: "2026-12-13T00:00:00.000Z",
};

function makeRepository(): DeckRepository {
  return {
    create: vi.fn().mockResolvedValue(deck),
    list: vi.fn().mockResolvedValue([deck]),
  };
}

describe("deck services", () => {
  it("creates a deck with its validated, trimmed title", async () => {
    const repository = makeRepository();

    await expect(createDeck("  Biology  ", repository)).resolves.toEqual({
      success: true,
      deck,
    });
    expect(repository.create).toHaveBeenCalledWith("Biology");
  });

  it("does not call the repository for invalid titles", async () => {
    const repository = makeRepository();

    await expect(createDeck("  ", repository)).resolves.toEqual({
      success: false,
      fieldError: "Enter a deck title.",
    });
    expect(repository.create).not.toHaveBeenCalled();
  });

  it("returns a safe failure when creating a deck fails", async () => {
    const repository = makeRepository();
    vi.mocked(repository.create).mockRejectedValueOnce(
      new Error("private database detail"),
    );

    await expect(createDeck("Biology", repository)).resolves.toEqual({
      success: false,
      message: "Could not save your deck. Please try again.",
    });
  });

  it("lists existing decks", async () => {
    await expect(listDecks(makeRepository())).resolves.toEqual({
      success: true,
      decks: [deck],
    });
  });

  it("returns a safe failure when loading decks fails", async () => {
    const repository = makeRepository();
    vi.mocked(repository.list).mockRejectedValueOnce(
      new Error("private database detail"),
    );

    await expect(listDecks(repository)).resolves.toEqual({
      success: false,
      message: "Could not load your decks. Please try again.",
    });
  });
});
