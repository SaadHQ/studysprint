import type { Card } from "@/lib/cards/card-service";

export type StudySessionStatus = "active" | "completed" | "ended" | "empty";

export type StudySession = {
  cards: Card[];
  index: number;
  revealed: boolean;
  status: StudySessionStatus;
};

export function beginStudySession(cards: Card[]): StudySession {
  return {
    cards: [...cards],
    index: 0,
    revealed: false,
    status: cards.length === 0 ? "empty" : "active",
  };
}

export function getCurrentStudyCard(session: StudySession): Card | null {
  return session.status === "active" ? session.cards[session.index] ?? null : null;
}

export function revealStudyAnswer(session: StudySession): StudySession {
  return session.status === "active" ? { ...session, revealed: true } : session;
}

export function advanceStudySession(session: StudySession): StudySession {
  if (session.status !== "active" || !session.revealed) return session;
  const nextIndex = session.index + 1;
  if (nextIndex >= session.cards.length) return { ...session, revealed: false, status: "completed" };
  return { ...session, index: nextIndex, revealed: false };
}

export function endStudySession(session: StudySession): StudySession {
  return session.status === "active" ? { ...session, revealed: false, status: "ended" } : session;
}
