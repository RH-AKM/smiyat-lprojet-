function CTA({ title, text, email }) {
  return (
    <section className="cta-section" id="contact">
      <div className="cta-inner">
        <h2>{title}</h2>
        <p>{text}</p>
        <a className="button button-primary" href={`mailto:${email}`}>
          Rejoindre la formation
          <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M3 5h14v10H3zM3 6l7 5 7-5" /></svg>
        </a>
      </div>
    </section>
  )
}

export default CTA
