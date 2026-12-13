import Link from "next/link";
import { DeckForm } from "./deck-form";
import { listDecks } from "@/lib/decks/deck-service";
import { supabaseDeckRepository } from "@/lib/decks/supabase-deck-repository";

export const dynamic = "force-dynamic";

export default async function Home() {
  const result = await listDecks(supabaseDeckRepository);

  return (
    <main className="page-shell">
      <header className="site-header">
        <Link className="brand" href="/" aria-label="StudySprint home">
          <span className="brand-mark" aria-hidden="true">S</span>
          <span>StudySprint</span>
        </Link>
        <span className="header-note">A little progress, every day.</span>
      </header>

      <section className="intro" aria-labelledby="page-title">
        <p className="eyebrow">YOUR STUDY SPACE</p>
        <h1 id="page-title">Make room for <span>what you’re learning.</span></h1>
        <p className="intro-copy">
          Create a deck for each subject. Your next study session starts here.
        </p>
      </section>

      <section className="workspace" aria-label="Your decks">
        <div className="section-heading">
          <div>
            <p className="eyebrow">LIBRARY</p>
            <h2>Your decks</h2>
          </div>
          {result.success && (
            <span className="deck-count">
              {result.decks.length} {result.decks.length === 1 ? "deck" : "decks"}
            </span>
          )}
        </div>

        {!result.success ? (
          <div className="notice error" role="alert">
            <p>{result.message}</p>
            <Link href="/">Try loading again</Link>
          </div>
        ) : result.decks.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon" aria-hidden="true">✳</div>
            <h3>Your first deck is waiting</h3>
            <p>Give a subject a name and start collecting what you learn.</p>
          </div>
        ) : (
          <ul className="deck-list">
            {result.decks.map((deck) => (
              <li className="deck-card" key={deck.id}>
                <span className="deck-icon" aria-hidden="true">▤</span>
                <div>
                  <h3>{deck.title}</h3>
                  <p>Created {new Date(deck.created_at).toLocaleDateString()}</p>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className="create-panel" aria-labelledby="create-heading">
        <div className="create-copy">
          <p className="eyebrow">START SOMETHING NEW</p>
          <h2 id="create-heading">Create a deck</h2>
          <p>Choose a clear name so you can find it when it’s time to study.</p>
        </div>
        <DeckForm />
      </section>

      <footer className="site-footer">
        <span>Small steps add up.</span>
        <span>One card at a time.</span>
      </footer>
    </main>
  );
}
