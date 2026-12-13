import { beforeEach, describe, expect, it, vi } from "vitest";

const { gradeStudyCardMock, revalidatePathMock } = vi.hoisted(() => ({
  gradeStudyCardMock: vi.fn(),
  revalidatePathMock: vi.fn(),
}));

vi.mock("@/lib/study/study-service", () => ({ gradeStudyCard: gradeStudyCardMock }));
vi.mock("@/lib/study/supabase-study-repository", () => ({
  supabaseStudyRepository: { list: vi.fn(), getCard: vi.fn(), updateBox: vi.fn() },
}));
vi.mock("next/cache", () => ({ revalidatePath: revalidatePathMock }));

import { gradeCardAction } from "./actions";
import { supabaseStudyRepository } from "@/lib/study/supabase-study-repository";

const updatedCard = {
  id: "card-1",
  deck_id: "deck-1",
  front: "Question",
  back: "Answer",
  box: 2,
  created_at: "2026-01-01T00:00:00.000Z",
  updated_at: "2026-01-01T00:00:00.000Z",
};

describe("gradeCardAction", () => {
  beforeEach(() => vi.clearAllMocks());

  it("persists a grade and refreshes deck and study views", async () => {
    gradeStudyCardMock.mockResolvedValueOnce({ success: true, card: updatedCard });

    await expect(gradeCardAction("deck-1", "card-1", "correct")).resolves.toEqual({
      success: true,
      card: updatedCard,
    });
    expect(gradeStudyCardMock).toHaveBeenCalledWith(
      "deck-1",
      "card-1",
      "correct",
      supabaseStudyRepository,
    );
    expect(revalidatePathMock).toHaveBeenCalledWith("/decks/deck-1");
    expect(revalidatePathMock).toHaveBeenCalledWith("/decks/deck-1/study");
  });

  it("returns safe persistence failures", async () => {
    gradeStudyCardMock.mockResolvedValueOnce({
      success: false,
      message: "Could not update your progress. Please try again.",
    });

    await expect(gradeCardAction("deck-1", "card-1", "wrong")).resolves.toEqual({
      success: false,
      message: "Could not update your progress. Please try again.",
    });
    expect(revalidatePathMock).not.toHaveBeenCalled();
  });
});
