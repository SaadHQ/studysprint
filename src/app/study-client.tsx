"use client";

import { useState, useTransition } from "react";
import type { Card } from "@/lib/cards/card-service";
import {
  advanceStudySession,
  beginStudySession,
  endStudySession,
  getCurrentStudyCard,
  revealStudyAnswer,
  type StudySession,
} from "@/lib/study/study-session";
import { gradeCardAction } from "./actions";
import { StudyView } from "./views";

export function StudyClient({ deckId, deckTitle, cards }: {
  deckId: string;
  deckTitle: string;
  cards: Card[];
}) {
  const [session, setSession] = useState<StudySession>(() => beginStudySession(cards));
  const [errorMessage, setErrorMessage] = useState<string>();
  const [pending, startTransition] = useTransition();

  function grade(answer: "correct" | "wrong") {
    const current = getCurrentStudyCard(session);
    if (!current) return;

    setErrorMessage(undefined);
    startTransition(async () => {
      const result = await gradeCardAction(deckId, current.id, answer);
      if (!result.success) {
        setErrorMessage(result.message);
        return;
      }
      setSession((active) => advanceStudySession(active));
    });
  }

  return (
    <StudyView
      deckTitle={deckTitle}
      deckHref={`/decks/${deckId}`}
      session={session}
      errorMessage={errorMessage}
      retryHref={`/decks/${deckId}/study`}
      pending={pending}
      onReveal={() => setSession((active) => revealStudyAnswer(active))}
      onCorrect={() => grade("correct")}
      onWrong={() => grade("wrong")}
      onEnd={() => setSession((active) => endStudySession(active))}
    />
  );
}
