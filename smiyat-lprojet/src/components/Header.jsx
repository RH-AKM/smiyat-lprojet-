function Header() {
  return (
    <header className="site-header">
      <div className="header-inner">
        <a className="brand" href="#top" aria-label="NAJM accueil">
          <span className="brand-mark" aria-hidden="true">
            <svg viewBox="0 0 24 24">
              <path d="M4 18V6l8 8 8-8v12" />
            </svg>
          </span>
          <span>NAJM</span>
        </a>
        <nav aria-label="Navigation principale">
          <a href="#programme">Programme</a>
          <a href="#projet">Projet</a>
          <a href="#contact">Contact</a>
        </nav>
        <a className="join-button" href="#contact">
          Rejoindre
          <svg viewBox="0 0 20 20" aria-hidden="true">
            <path d="M4 10h10M10 6l4 4-4 4" />
          </svg>
        </a>
      </div>
    </header>
  )
}

export default Header
