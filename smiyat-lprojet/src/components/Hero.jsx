function Hero() {
  return (
    <section className="hero-section" id="top">
      <div className="hero-copy">
        <p className="eyebrow">FORMATION WEB · 2026–2027</p>
        <h1><span>Une semaine.</span><br />Un sprint. Un projet.</h1>
        <p className="hero-text">
          Apprendre, pratiquer et livrer. Une formation pensée pour passer
          rapidement des concepts React à un projet complet.
        </p>
        <div className="hero-actions">
          <a className="button button-primary" href="#programme">
            Découvrir le programme
            <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 10h10M10 6l4 4-4 4" /></svg>
          </a>
          <a className="button button-secondary" href="#projet">
            Voir le projet React
            <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 10h10M10 6l4 4-4 4" /></svg>
          </a>
        </div>
      </div>

      <aside className="stats-card" aria-label="Statistiques de la formation">
        <div>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 4h14v16H5zM8 8h8M8 12h8M8 16h5" /></svg>
          <strong>7</strong><span>Sprints</span>
        </div>
        <div>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3v3M18 3v3M4 8h16M5 5h14a1 1 0 0 1 1 1v14H4V6a1 1 0 0 1 1-1ZM8 12h2v2H8z" /></svg>
          <strong>5</strong><span>Jours / sprint</span>
        </div>
        <div>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM16 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM3 19v-2a5 5 0 0 1 10 0v2M13 19v-2a5 5 0 0 1 8-4v6" /></svg>
          <strong>2</strong><span>Groupes</span>
        </div>
      </aside>
    </section>
  )
}

export default Hero
