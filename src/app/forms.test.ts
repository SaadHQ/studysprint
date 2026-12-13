import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { beforeEach, describe, expect, it, vi } from "vitest";

const { useActionStateMock } = vi.hoisted(() => ({ useActionStateMock: vi.fn() }));

vi.mock("react", async (importOriginal) => {
  const actual = await importOriginal<typeof import("react")>();
  return { ...actual, useActionState: useActionStateMock };
});

import { CardForm } from "./card-form";
import { DeckForm } from "./deck-form";

function renderDeckForm() {
  return renderToStaticMarkup(createElement(DeckForm));
}

function renderCardForm() {
  return renderToStaticMarkup(createElement(CardForm, { deckId: "deck-1" }));
}

describe("accessible creation forms", () => {
  beforeEach(() => {
    useActionStateMock.mockReset();
    useActionStateMock.mockReturnValue([{ status: "idle" }, vi.fn(), false]);
  });

  it("associates deck title errors with the labelled field", () => {
    useActionStateMock.mockReturnValueOnce([
      { status: "error", fieldError: "Enter a deck title." },
      vi.fn(),
      false,
    ]);

    const markup = renderDeckForm();

    expect(markup).toContain('<label for="deck-title">Deck name</label>');
    expect(markup).toContain('aria-invalid="true"');
    expect(markup).toContain('aria-describedby="title-error"');
    expect(markup).toContain('id="title-error" role="alert"');
  });

  it("announces deck creation success and pending status", () => {
    useActionStateMock.mockReturnValueOnce([
      { status: "success", message: "Deck created." },
      vi.fn(),
      true,
    ]);

    const markup = renderDeckForm();

    expect(markup).toContain('role="status"');
    expect(markup).toContain("Deck created.");
    expect(markup).toContain('disabled=""');
    expect(markup).toContain("Creating");
  });

  it("announces a deck save failure without marking the field invalid", () => {
    useActionStateMock.mockReturnValueOnce([
      { status: "error", message: "Could not save your deck. Please try again." },
      vi.fn(),
      false,
    ]);

    const markup = renderDeckForm();

    expect(markup).toContain('role="alert"');
    expect(markup).toContain("Could not save your deck.");
    expect(markup).not.toContain('aria-invalid="true"');
  });

  it("associates independent card field errors with accessible labels", () => {
    useActionStateMock.mockReturnValueOnce([
      {
        status: "error",
        fieldErrors: { front: "Enter a question.", back: "Enter an answer." },
      },
      vi.fn(),
      false,
    ]);

    const markup = renderCardForm();

    expect(markup).toContain('<label for="card-front">Question</label>');
    expect(markup).toContain('<label for="card-back">Answer</label>');
    expect(markup).toContain('id="card-front"');
    expect(markup).toContain('id="card-back"');
    expect(markup).toContain('aria-describedby="card-front-error"');
    expect(markup).toContain('aria-describedby="card-back-error"');
    expect(markup.match(/aria-invalid="true"/g)).toHaveLength(2);
    expect(markup).toContain("Enter a question.");
    expect(markup).toContain("Enter an answer.");
  });

  it("announces card creation success", () => {
    useActionStateMock.mockReturnValueOnce([
      { status: "success", message: "Card created." },
      vi.fn(),
      false,
    ]);

    const markup = renderCardForm();

    expect(markup).toContain('role="status"');
    expect(markup).toContain("Card created.");
  });

  it("announces card save failures", () => {
    useActionStateMock.mockReturnValueOnce([
      { status: "error", message: "Could not save your card. Please try again." },
      vi.fn(),
      false,
    ]);

    const markup = renderCardForm();

    expect(markup).toContain('role="alert"');
    expect(markup).toContain("Could not save your card.");
  });
});
