import SectionTitle from './SectionTitle.jsx'

function Project() {
  const points = ['Vite + React', 'JSX & props', 'CSS responsive', 'Livraison GitHub']

  return (
    <section className="project-section" id="projet">
      <div className="project-inner">
        <div className="project-copy">
          <SectionTitle
            kicker="Projet du sprint 02"
            title="Une landing page en React."
            light
          />
          <ul className="project-list">
            {points.map((point) => (
              <li key={point}>
                <span aria-hidden="true">
                  <svg viewBox="0 0 16 16"><path d="m3 8 3 3 7-7" /></svg>
                </span>
                {point}
              </li>
            ))}
          </ul>
        </div>

        <aside className="code-card" aria-label="Structure du projet React">
          <div className="code-card-header">
            <span />
            <span />
            <span />
          </div>
          <pre><code>{`const sprint = "02"

<App>
  <Header />
  <Hero />
  <Program />
  <Project />
  <CTA />
</App>`}</code></pre>
        </aside>
      </div>
    </section>
  )
}

export default Project
