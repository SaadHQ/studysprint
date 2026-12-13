import Link from "next/link";
import { DeckForm } from "./deck-form";
import { listDecks } from "@/lib/decks/deck-service";
import { supabaseDeckRepository } from "@/lib/decks/supabase-deck-repository";
import { DeckListView } from "./views";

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

      <DeckListView
        decks={result.success ? result.decks : []}
        status={result.success ? "ready" : "error"}
        message={result.success ? undefined : result.message}
      />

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
