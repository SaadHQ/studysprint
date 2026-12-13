export default function Loading() {
  return (
    <main className="page-shell" aria-busy="true">
      <header className="site-header"><span className="brand">StudySprint</span></header>
      <section className="workspace loading-panel" role="status" aria-live="polite">
        <span className="loading-mark" aria-hidden="true" />
        <p>Loading your study space…</p>
      </section>
    </main>
  );
}
