function FeatureCard({ number, title, description }) {
  return (
    <article className="feature-card">
      <div className="feature-card-head">
        <span>{number}</span>
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M5 12h14M13 6l6 6-6 6" />
        </svg>
      </div>
      <h3>{title}</h3>
      <p>{description}</p>
    </article>
  )
}

export default FeatureCard
