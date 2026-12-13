import { useState } from 'react';
import { Download, Menu, X } from 'lucide-react';
import { profile } from '../data/profile';

const navItems = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' }
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLinkClick = () => {
    setMenuOpen(false);
  };

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <a href="#home" className="nav-brand" aria-label={`${profile.name} home`}>
          <span className="nav-brand-mark" aria-hidden="true">
            {profile.initials}
          </span>
          <span>{profile.name}</span>
        </a>

        <nav className="nav-links" aria-label="Primary navigation">
          {navItems.map((item) => (
            <a key={item.href} href={item.href} className="nav-link">
              {item.label}
            </a>
          ))}
        </nav>

        <div className="nav-actions">
          <a
            href={profile.resumeUrl}
            download="Meraj_Alam_Resume.pdf"
            className="btn btn-secondary btn-sm"
          >
            <Download size={15} aria-hidden="true" />
            <span>Resume</span>
          </a>

          <button
            type="button"
            className="nav-toggle"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-menu"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          </button>
        </div>
      </div>

      <div id="mobile-nav-menu" className={`mobile-menu ${menuOpen ? 'open' : ''}`}>
        <nav aria-label="Mobile navigation">
          <ul className="mobile-menu-links">
            {navItems.map((item) => (
              <li key={item.href}>
                <a href={item.href} className="mobile-menu-link" onClick={handleLinkClick}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <a
          href={profile.resumeUrl}
          download="Meraj_Alam_Resume.pdf"
          className="btn btn-secondary btn-sm"
          onClick={handleLinkClick}
        >
          <Download size={15} aria-hidden="true" />
          <span>Download Resume</span>
        </a>
      </div>
    </header>
  );
}
