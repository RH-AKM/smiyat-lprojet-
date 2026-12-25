import { useState } from 'react'
import './Navbar.css'

const links = [
  { label: 'Formation', href: '#formation' },
  { label: 'Sprints', href: '#sprints' },
  { label: 'Programme', href: '#programme' },
]

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="navbar">
      <a className="navbar-brand" href="#home"       aria-label="Formation Web">
        <svg
          className="navbar-logo"
          viewBox="0 0 32 32"
          role="img"
          aria-label="Sprint Hub"
        >
          <rect width="32" height="32" rx="9" fill="#2563EB" />
          <path
            d="M10 19.5 15 11l1.5 6H22l-5 8-1.5-6H10Z"
            fill="#FFFFFF"
          />
          <circle cx="23.5" cy="8.5" r="2" fill="#22D3EE" />
        </svg>
        <span>Formation Web</span>
      </a>

      <nav
        id="mobile-navigation"
        className={`navbar-links${menuOpen ? ' is-open' : ''}`}
        aria-label="Main navigation"
      >
        {links.map((link) => (
          <a
            key={link.label}
            href={link.href}
            onClick={() => setMenuOpen(false)}
          >
            {link.label}
          </a>
        ))}
      </nav>

      <div className="navbar-actions">
        <a className="navbar-signin" href="#programme">Ressources</a>
        <a className="navbar-cta" href="#sprints">Voir les sprints</a>
      </div>

      <button
        className="navbar-menu-toggle"
        type="button"
        aria-label={menuOpen ? 'Close menu' : 'Open menu'}
        aria-expanded={menuOpen}
        aria-controls="mobile-navigation"
        onClick={() => setMenuOpen((isOpen) => !isOpen)}
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          {menuOpen ? (
            <path d="m6 6 12 12M18 6 6 18" />
          ) : (
            <path d="M4 7h16M4 12h16M4 17h16" />
          )}
        </svg>
      </button>
    </header>
  )
}

export default Navbar
