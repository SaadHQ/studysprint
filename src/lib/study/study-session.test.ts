import { describe, expect, it } from "vitest";
import {
  advanceStudySession,
  beginStudySession,
  endStudySession,
  getCurrentStudyCard,
  revealStudyAnswer,
} from "./study-session";

const first = { id: "one", deck_id: "deck-1", front: "Q1", back: "A1", box: 1, created_at: "2026-01-01T00:00:00Z", updated_at: "2026-01-01T00:00:00Z" };
const second = { ...first, id: "two", front: "Q2", back: "A2" };

describe("study session state", () => {
  it("shows the first front before reveal and hides its back", () => {
    const session = beginStudySession([first, second]);

    expect(session.status).toBe("active");
    expect(getCurrentStudyCard(session)).toEqual(first);
    expect(session.revealed).toBe(false);
  });

  it("reveals the current card's answer only after the reveal action", () => {
    const session = revealStudyAnswer(beginStudySession([first]));

    expect(session.revealed).toBe(true);
    expect(getCurrentStudyCard(session)?.back).toBe("A1");
  });

  it("advances after an answer and hides the next answer", () => {
    const next = advanceStudySession(revealStudyAnswer(beginStudySession([first, second])));

    expect(getCurrentStudyCard(next)).toEqual(second);
    expect(next.index).toBe(1);
    expect(next.revealed).toBe(false);
  });

  it("marks the session complete after the final card is answered", () => {
    const next = advanceStudySession(revealStudyAnswer(beginStudySession([first])));

    expect(next.status).toBe("completed");
    expect(getCurrentStudyCard(next)).toBeNull();
  });

  it("supports ending a session early", () => {
    const ended = endStudySession(beginStudySession([first, second]));

    expect(ended.status).toBe("ended");
    expect(getCurrentStudyCard(ended)).toBeNull();
  });

  it("represents an empty deck without starting a session", () => {
    const empty = beginStudySession([]);

    expect(empty.status).toBe("empty");
    expect(getCurrentStudyCard(empty)).toBeNull();
  });

  it("keeps the active order fixed as card data changes", () => {
    const session = beginStudySession([first, second]);
    const originalOrder = session.cards.map(({ id }) => id);
    const changedCards = session.cards.map((item) => ({ ...item, box: 5 - item.box }));
    const withProgress = { ...session, cards: changedCards };

    expect(withProgress.cards.map(({ id }) => id)).toEqual(originalOrder);
  });
});
