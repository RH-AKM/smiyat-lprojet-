function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="site-footer">
      <a className="brand footer-brand" href="#top" aria-label="Retour en haut">
        <span className="brand-mark" aria-hidden="true">
          <svg viewBox="0 0 24 24"><path d="M4 18V6l8 8 8-8v12" /></svg>
        </span>
        <span>NAJM</span>
      </a>
      <p>© {year} NAJM — Formation web G1 &amp; G2</p>
      <nav aria-label="Navigation secondaire">
        <a href="#programme">Programme</a>
        <a href="#projet">Projet</a>
        <a href="#contact">Contact</a>
      </nav>
    </footer>
  )
}

export default Footer
