import Link from "next/link";
import { notFound } from "next/navigation";
import { CardForm } from "@/app/card-form";
import { listCards } from "@/lib/cards/card-service";
import { supabaseCardRepository } from "@/lib/cards/supabase-card-repository";
import { getDeckById } from "@/lib/decks/supabase-deck-repository";
import { DeckDetailView } from "@/app/views";

export const dynamic = "force-dynamic";

export default async function DeckDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  let deck;

  try {
    deck = await getDeckById(id);
  } catch {
    return (
      <main className="page-shell">
        <header className="site-header"><Link className="brand" href="/">StudySprint</Link></header>
        <div className="notice error" role="alert">
          <p>Could not load this deck. Please try again.</p>
          <Link href={`/decks/${encodeURIComponent(id)}`}>Try loading again</Link>
        </div>
      </main>
    );
  }

  if (!deck) notFound();
  const result = await listCards(deck.id, supabaseCardRepository);

  return (
    <main className="page-shell">
      <header className="site-header">
        <Link className="brand" href="/" aria-label="StudySprint home">
          <span className="brand-mark" aria-hidden="true">S</span>
          <span>StudySprint</span>
        </Link>
        <Link href="/">All decks</Link>
      </header>
      <section className="intro" aria-labelledby="deck-title">
        <p className="eyebrow">DECK</p>
        <h1 id="deck-title">{deck.title}</h1>
        <p className="intro-copy">Add questions and answers to build this deck.</p>
      </section>
      <DeckDetailView
        deck={deck}
        cards={result.success ? result.cards : []}
        status={result.success ? "ready" : "error"}
        message={result.success ? undefined : result.message}
        cardForm={<CardForm deckId={deck.id} />}
      />
      <footer className="site-footer"><Link href="/">Back to your decks</Link></footer>
    </main>
  );
}
