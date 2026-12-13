import Link from "next/link";
import type { ReactNode } from "react";
import type { Deck } from "@/lib/decks/deck-service";
import type { Card } from "@/lib/cards/card-service";
import type { StudySession } from "@/lib/study/study-session";

type ViewStatus = "ready" | "loading" | "error";

export function DeckListView({
  decks,
  status,
  message,
}: {
  decks: Deck[];
  status: ViewStatus;
  message?: string;
}) {
  return (
    <section className="workspace" aria-label="Your decks" aria-busy={status === "loading"}>
      <div className="section-heading">
        <div><p className="eyebrow">LIBRARY</p><h2>Your decks</h2></div>
        {status === "ready" && <span className="deck-count">{decks.length} {decks.length === 1 ? "deck" : "decks"}</span>}
      </div>
      {status === "loading" ? (
        <p role="status">Loading decks…</p>
      ) : status === "error" ? (
        <div className="notice error" role="alert">
          <p>{message ?? "Could not load your decks. Please try again."}</p>
          <Link href="/">Try loading again</Link>
        </div>
      ) : decks.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon" aria-hidden="true">✳</div>
          <h3>Your first deck is waiting</h3>
          <p>Give a subject a name and start collecting what you learn.</p>
        </div>
      ) : (
        <ul className="deck-list">
          {decks.map((deck) => (
            <li className="deck-card" key={deck.id}>
              <Link className="deck-link" href={`/decks/${deck.id}`} aria-label={`Open ${deck.title} deck`}>
                <span className="deck-icon" aria-hidden="true">▤</span>
                <div><h3>{deck.title}</h3><p>Created {new Date(deck.created_at).toLocaleDateString()}</p></div>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

export function DeckDetailView({
  deck,
  cards,
  status,
  message,
  cardForm,
}: {
  deck: Deck;
  cards: Card[];
  status: ViewStatus;
  message?: string;
  cardForm?: ReactNode;
}) {
  const hasCards = status === "ready" && cards.length > 0;

  return (
    <>
      <section className="workspace" aria-labelledby="cards-heading" aria-busy={status === "loading"}>
        <div className="section-heading">
          <div><p className="eyebrow">YOUR MATERIAL</p><h2 id="cards-heading">Cards</h2></div>
          {status === "ready" && <span className="deck-count">{cards.length} {cards.length === 1 ? "card" : "cards"}</span>}
        </div>
        {status === "loading" ? (
          <p role="status">Loading cards…</p>
        ) : status === "error" ? (
          <div className="notice error" role="alert">
            <p>{message ?? "Could not load cards. Please try again."}</p>
            <Link href={`/decks/${deck.id}`}>Try loading again</Link>
          </div>
        ) : cards.length === 0 ? (
          <div className="empty-state">
            <h3>No cards yet</h3>
            <p>Add a card to this deck before starting a study session.</p>
          </div>
        ) : (
          <ul className="deck-list card-list">
            {cards.map((card) => (
              <li className="deck-card card-item" key={card.id}>
                <div><h3>{card.front}</h3><p>{card.back}</p></div>
                <span className="deck-count">Box {card.box}</span>
              </li>
            ))}
          </ul>
        )}
        {hasCards && <Link className="button-link" href={`/decks/${deck.id}/study`}>Study this deck</Link>}
      </section>

      <section className="create-panel" aria-labelledby="create-card-heading">
        <div className="create-copy">
          <p className="eyebrow">KEEP BUILDING</p>
          <h2 id="create-card-heading">Add a card</h2>
          <p>Keep each question and answer short and clear.</p>
        </div>
        {cardForm}
      </section>
    </>
  );
}

export function StudyView({
  deckTitle,
  deckHref,
  session,
  loading = false,
  loadError,
  errorMessage,
  retryHref,
  pending = false,
  onReveal,
  onCorrect,
  onWrong,
  onEnd,
}: {
  deckTitle: string;
  deckHref: string;
  session: StudySession;
  loading?: boolean;
  loadError?: string;
  errorMessage?: string;
  retryHref?: string;
  pending?: boolean;
  onReveal?: () => void;
  onCorrect?: () => void;
  onWrong?: () => void;
  onEnd?: () => void;
}) {
  const current = session.status === "active" ? session.cards[session.index] : null;
  const cardNumber = session.index + 1;

  return (
    <section className="study-shell" aria-labelledby="study-heading" aria-busy={loading || pending}>
      <div className="study-heading">
        <p className="eyebrow">STUDY SESSION</p>
        <h1 id="study-heading">{deckTitle}</h1>
        <Link href={deckHref}>Back to deck</Link>
      </div>

      {loading ? (
        <div className="study-card empty-state" role="status">Loading your study session…</div>
      ) : loadError ? (
        <div className="study-card notice error" role="alert">
          <p>{loadError}</p>
          {retryHref && <Link href={retryHref}>Try loading again</Link>}
        </div>
      ) : session.status === "empty" ? (
        <div className="study-card empty-state">
          <h2>No cards to study</h2>
          <p>Add cards before starting a study session.</p>
          <Link className="button-link" href={deckHref}>Add cards</Link>
        </div>
      ) : session.status === "completed" ? (
        <div className="study-card empty-state" role="status">
          <h2>Study session complete</h2>
          <p>You reviewed all {session.cards.length} {session.cards.length === 1 ? "card" : "cards"} in this session.</p>
          <Link className="button-link" href={deckHref}>Return to deck</Link>
        </div>
      ) : session.status === "ended" ? (
        <div className="study-card empty-state" role="status">
          <h2>Study session ended</h2>
          <p>Your progress so far has been saved.</p>
          <Link className="button-link" href={deckHref}>Return to deck</Link>
        </div>
      ) : current ? (
        <div className="study-card">
          <div className="study-progress">
            <span>Card {cardNumber} of {session.cards.length}</span>
            <span>Box {current.box}</span>
          </div>
          <div className="study-prompt" aria-live="polite">
            <p className="eyebrow">QUESTION</p>
            <h2>{current.front}</h2>
            {session.revealed && (
              <div className="study-answer">
                <p className="eyebrow">ANSWER</p>
                <p>{current.back}</p>
              </div>
            )}
          </div>
          {errorMessage && <p className="form-message error" role="alert">{errorMessage}</p>}
          <div className="study-actions">
            {!session.revealed ? (
              <button type="button" className="button-primary" onClick={onReveal}>Reveal answer</button>
            ) : (
              <>
                <button type="button" className="button-secondary" onClick={onWrong} disabled={pending}>Wrong</button>
                <button type="button" className="button-primary" onClick={onCorrect} disabled={pending}>Correct</button>
              </>
            )}
            <button type="button" className="button-quiet" onClick={onEnd} disabled={pending}>End session</button>
          </div>
        </div>
      ) : null}
    </section>
  );
}
