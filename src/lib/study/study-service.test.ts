import { describe, expect, it, vi } from "vitest";
import {
  calculateNextBox,
  gradeStudyCard,
  loadStudyCards,
  orderStudyCards,
  type StudyRepository,
} from "./study-service";

const card = (overrides: Partial<{
  id: string;
  deck_id: string;
  front: string;
  back: string;
  box: number;
  created_at: string;
  updated_at: string;
}> = {}) => ({
  id: "card-1",
  deck_id: "deck-1",
  front: "Question",
  back: "Answer",
  box: 1,
  created_at: "2026-12-13T00:00:00.000Z",
  updated_at: "2026-12-13T00:00:00.000Z",
  ...overrides,
});

function makeRepository(current = card()): StudyRepository {
  return {
    list: vi.fn().mockResolvedValue([current]),
    getCard: vi.fn().mockResolvedValue(current),
    updateBox: vi.fn().mockImplementation(async (_deckId, _cardId, box) => ({ ...current, box })),
  };
}

describe("Leitner box transitions", () => {
  it.each([[1, 2], [2, 3], [3, 4], [4, 5], [5, 5]])(
    "moves a correct box %i card to box %i",
    (current, expected) => {
      expect(calculateNextBox(current, "correct")).toBe(expected);
    },
  );

  it.each([1, 2, 3, 4, 5])("resets a wrong box %i card to box 1", (current) => {
    expect(calculateNextBox(current, "wrong")).toBe(1);
  });

  it.each([0, 6, -1, 1.5])("rejects invalid box value %s", (box) => {
    expect(calculateNextBox(box, "correct")).toBeNull();
  });
});

describe("study service", () => {
  it("orders by box, then creation time, then ID", () => {
    const cards = [
      card({ id: "z", box: 2, created_at: "2026-01-01T00:00:00.000Z" }),
      card({ id: "b", box: 1, created_at: "2026-01-02T00:00:00.000Z" }),
      card({ id: "c", box: 1, created_at: "2026-01-01T00:00:00.000Z" }),
      card({ id: "a", box: 1, created_at: "2026-01-01T00:00:00.000Z" }),
    ];

    expect(orderStudyCards(cards).map(({ id }) => id)).toEqual(["a", "c", "b", "z"]);
  });

  it("loads the selected deck's cards in stable study order", async () => {
    const repository = makeRepository();
    const cards = [
      card({ id: "higher", box: 3 }),
      card({ id: "lower", box: 1 }),
    ];
    vi.mocked(repository.list).mockResolvedValueOnce(cards);

    await expect(loadStudyCards("deck-1", repository)).resolves.toEqual({
      success: true,
      cards: [cards[1], cards[0]],
    });
    expect(repository.list).toHaveBeenCalledWith("deck-1");
  });

  it("returns an empty successful session for a deck with no cards", async () => {
    const repository = makeRepository();
    vi.mocked(repository.list).mockResolvedValueOnce([]);

    await expect(loadStudyCards("deck-1", repository)).resolves.toEqual({
      success: true,
      cards: [],
    });
  });

  it("rejects invalid stored box values while loading", async () => {
    const repository = makeRepository(card({ box: 6 }));

    await expect(loadStudyCards("deck-1", repository)).resolves.toEqual({
      success: false,
      message: "Could not load this study session. Please try again.",
    });
  });

  it("saves the calculated box for the selected card and deck", async () => {
    const repository = makeRepository(card({ box: 3 }));

    await expect(gradeStudyCard("deck-1", "card-1", "correct", repository)).resolves.toEqual({
      success: true,
      card: card({ box: 4 }),
    });
    expect(repository.getCard).toHaveBeenCalledWith("deck-1", "card-1");
    expect(repository.updateBox).toHaveBeenCalledWith("deck-1", "card-1", 4);
  });

  it("does not update a card that does not belong to the selected deck", async () => {
    const repository = makeRepository(card({ deck_id: "other-deck" }));

    await expect(gradeStudyCard("deck-1", "card-1", "wrong", repository)).resolves.toEqual({
      success: false,
      message: "Could not update your progress. Please try again.",
    });
    expect(repository.updateBox).not.toHaveBeenCalled();
  });

  it("returns a safe error when saving progress fails", async () => {
    const repository = makeRepository();
    vi.mocked(repository.updateBox).mockRejectedValueOnce(new Error("private database detail"));

    await expect(gradeStudyCard("deck-1", "card-1", "wrong", repository)).resolves.toEqual({
      success: false,
      message: "Could not update your progress. Please try again.",
    });
  });

  it("returns a safe error when loading study cards fails", async () => {
    const repository = makeRepository();
    vi.mocked(repository.list).mockRejectedValueOnce(new Error("private database detail"));

    await expect(loadStudyCards("deck-1", repository)).resolves.toEqual({
      success: false,
      message: "Could not load this study session. Please try again.",
    });
  });
});
