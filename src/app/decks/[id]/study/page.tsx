import Link from "next/link";
import { notFound } from "next/navigation";
import { loadStudyCards } from "@/lib/study/study-service";
import { supabaseStudyRepository } from "@/lib/study/supabase-study-repository";
import { getDeckById } from "@/lib/decks/supabase-deck-repository";
import { StudyClient } from "@/app/study-client";
import { StudyView } from "@/app/views";

export const dynamic = "force-dynamic";

export default async function StudyPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  let deck;

  try {
    deck = await getDeckById(id);
  } catch {
    return (
      <main className="page-shell">
        <header className="site-header"><Link className="brand" href="/">StudySprint</Link></header>
        <StudyView
          deckTitle="Study session"
          deckHref={`/decks/${encodeURIComponent(id)}`}
          session={{ cards: [], index: 0, revealed: false, status: "empty" }}
          loadError="Could not load this deck. Please try again."
          retryHref={`/decks/${encodeURIComponent(id)}/study`}
        />
      </main>
    );
  }

  if (!deck) notFound();
  const result = await loadStudyCards(deck.id, supabaseStudyRepository);

  return (
    <main className="page-shell">
      <header className="site-header">
        <Link className="brand" href="/" aria-label="StudySprint home">
          <span className="brand-mark" aria-hidden="true">S</span>
          <span>StudySprint</span>
        </Link>
        <Link href={`/decks/${deck.id}`}>Deck details</Link>
      </header>
      {result.success ? (
        <StudyClient deckId={deck.id} deckTitle={deck.title} cards={result.cards} />
      ) : (
        <StudyView
          deckTitle={deck.title}
          deckHref={`/decks/${deck.id}`}
          session={{ cards: [], index: 0, revealed: false, status: "empty" }}
          loadError={result.message}
          retryHref={`/decks/${deck.id}/study`}
        />
      )}
    </main>
  );
}
