import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { beginStudySession, revealStudyAnswer } from "@/lib/study/study-session";
import { DeckDetailView, DeckListView, StudyView } from "./views";

const deck = { id: "deck-1", title: "Biology", created_at: "2026-01-01T00:00:00.000Z" };
const card = {
  id: "card-1",
  deck_id: "deck-1",
  front: "What is a cell?",
  back: "The basic unit of life.",
  box: 1,
  created_at: "2026-01-01T00:00:00.000Z",
  updated_at: "2026-01-01T00:00:00.000Z",
};

describe("responsive app views", () => {
  it("renders deck list content, empty, error, and loading states", () => {
    const loaded = renderToStaticMarkup(createElement(DeckListView, { status: "ready", decks: [deck] }));
    const empty = renderToStaticMarkup(createElement(DeckListView, { status: "ready", decks: [] }));
    const error = renderToStaticMarkup(createElement(DeckListView, { status: "error", decks: [], message: "Could not load decks." }));
    const loading = renderToStaticMarkup(createElement(DeckListView, { status: "loading", decks: [] }));

    expect(loaded).toContain("Biology");
    expect(loaded).toContain('href="/decks/deck-1"');
    expect(empty).toContain("Your first deck is waiting");
    expect(error).toContain("Could not load decks.");
    expect(loading).toContain("Loading decks");
  });

  it("renders deck detail cards, card form, empty, and error states", () => {
    const loaded = renderToStaticMarkup(createElement(DeckDetailView, {
      deck,
      cards: [card],
      status: "ready",
      cardForm: createElement("form", null, "Add card form"),
    }));
    const empty = renderToStaticMarkup(createElement(DeckDetailView, { deck, cards: [], status: "ready" }));
    const error = renderToStaticMarkup(createElement(DeckDetailView, {
      deck,
      cards: [],
      status: "error",
      message: "Could not load cards.",
    }));
    const loading = renderToStaticMarkup(createElement(DeckDetailView, {
      deck,
      cards: [],
      status: "loading",
    }));

    expect(loaded).toContain("What is a cell?");
    expect(loaded).toContain("Add card form");
    expect(loaded).toContain('href="/decks/deck-1/study"');
    expect(empty).toContain("No cards yet");
    expect(error).toContain("Could not load cards.");
    expect(loading).toContain("Loading cards");
  });

  it("renders study front before reveal, then back and answer controls", () => {
    const initial = renderToStaticMarkup(createElement(StudyView, {
      deckTitle: deck.title,
      deckHref: "/decks/deck-1",
      session: beginStudySession([card]),
    }));
    const revealed = renderToStaticMarkup(createElement(StudyView, {
      deckTitle: deck.title,
      deckHref: "/decks/deck-1",
      session: revealStudyAnswer(beginStudySession([card])),
    }));

    expect(initial).toContain("What is a cell?");
    expect(initial).not.toContain("The basic unit of life.");
    expect(initial).toContain("Reveal answer");
    expect(revealed).toContain("The basic unit of life.");
    expect(revealed).toContain("Correct");
    expect(revealed).toContain("Wrong");
  });

  it("renders empty, completed, ended, and save-error study states", () => {
    const empty = renderToStaticMarkup(createElement(StudyView, {
      deckTitle: deck.title,
      deckHref: "/decks/deck-1",
      session: beginStudySession([]),
    }));
    const completed = renderToStaticMarkup(createElement(StudyView, {
      deckTitle: deck.title,
      deckHref: "/decks/deck-1",
      session: { ...beginStudySession([card]), status: "completed" },
    }));
    const ended = renderToStaticMarkup(createElement(StudyView, {
      deckTitle: deck.title,
      deckHref: "/decks/deck-1",
      session: { ...beginStudySession([card]), status: "ended" },
    }));
    const saveError = renderToStaticMarkup(createElement(StudyView, {
      deckTitle: deck.title,
      deckHref: "/decks/deck-1",
      session: revealStudyAnswer(beginStudySession([card])),
      errorMessage: "Could not update your progress.",
    }));
    const loadError = renderToStaticMarkup(createElement(StudyView, {
      deckTitle: deck.title,
      deckHref: "/decks/deck-1",
      session: beginStudySession([]),
      loadError: "Could not load this study session.",
      retryHref: "/decks/deck-1/study",
    }));
    const loading = renderToStaticMarkup(createElement(StudyView, {
      deckTitle: deck.title,
      deckHref: "/decks/deck-1",
      session: beginStudySession([]),
      loading: true,
    }));

    expect(empty).toContain("Add cards before starting a study session");
    expect(completed).toContain("Study session complete");
    expect(ended).toContain("Study session ended");
    expect(saveError).toContain("Could not update your progress.");
    expect(loadError).toContain("Could not load this study session.");
    expect(loadError).toContain("Try loading again");
    expect(loading).toContain("Loading your study session");
  });
});
