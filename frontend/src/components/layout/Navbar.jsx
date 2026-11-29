import { useState } from 'react';
import { Compass, Menu, X } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="site-header">
      <Link aria-label="JacExplore home" className="brand" to="/">
        <span className="brand-mark"><Compass size={21} aria-hidden="true" /></span>
        <span>Jac<span className="brand-accent">Explore</span></span>
      </Link>
      <nav aria-label="Main navigation" className={`desktop-nav${menuOpen ? ' mobile-nav-open' : ''}`}>
        <Link to="/">Home</Link>
        <a href="/#discover" onClick={() => setMenuOpen(false)}>Discover</a>
        <a href="/#about" onClick={() => setMenuOpen(false)}>About</a>
      </nav>
      <a className="header-cta" href="#discover">Start exploring</a>
      <button
        aria-expanded={menuOpen}
        aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
        className="menu-button"
        onClick={() => setMenuOpen((open) => !open)}
        type="button"
      >
        {menuOpen ? <X size={23} aria-hidden="true" /> : <Menu size={23} aria-hidden="true" />}
      </button>
    </header>
  );
}
