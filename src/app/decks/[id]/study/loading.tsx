export default function StudyLoading() {
  return (
    <main className="page-shell" aria-busy="true">
      <header className="site-header"><span className="brand">StudySprint</span></header>
      <section className="study-shell" role="status" aria-live="polite">
        <p className="eyebrow">STUDY SESSION</p>
        <div className="study-card loading-panel">
          <span className="loading-mark" aria-hidden="true" />
          <p>Loading your cards…</p>
        </div>
      </section>
    </main>
  );
}
