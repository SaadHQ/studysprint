import { beforeEach, describe, expect, it, vi } from "vitest";

const { createDeckMock, revalidatePathMock } = vi.hoisted(() => ({
  createDeckMock: vi.fn(),
  revalidatePathMock: vi.fn(),
}));

vi.mock("@/lib/decks/deck-service", () => ({
  createDeck: createDeckMock,
}));

vi.mock("@/lib/decks/supabase-deck-repository", () => ({
  supabaseDeckRepository: { create: vi.fn(), list: vi.fn() },
}));

vi.mock("next/cache", () => ({
  revalidatePath: revalidatePathMock,
}));

import { createDeckAction } from "./actions";
import { supabaseDeckRepository } from "@/lib/decks/supabase-deck-repository";

describe("createDeckAction", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("passes the submitted title and repository to createDeck, then revalidates", async () => {
    createDeckMock.mockResolvedValueOnce({
      success: true,
      deck: {
        id: "deck-1",
        title: "Biology",
        created_at: "2026-12-13T00:00:00.000Z",
      },
    });
    const formData = new FormData();
    formData.set("title", "Biology");

    await expect(
      createDeckAction({ status: "idle" }, formData),
    ).resolves.toEqual({ status: "success", message: "Deck created." });

    expect(createDeckMock).toHaveBeenCalledWith(
      "Biology",
      supabaseDeckRepository,
    );
    expect(revalidatePathMock).toHaveBeenCalledWith("/");
  });

  it("preserves validation errors without revalidating", async () => {
    createDeckMock.mockResolvedValueOnce({
      success: false,
      fieldError: "Enter a deck title.",
    });
    const formData = new FormData();

    await expect(
      createDeckAction({ status: "idle" }, formData),
    ).resolves.toEqual({
      status: "error",
      fieldError: "Enter a deck title.",
    });
    expect(createDeckMock).toHaveBeenCalledWith(
      null,
      supabaseDeckRepository,
    );
    expect(revalidatePathMock).not.toHaveBeenCalled();
  });
});
