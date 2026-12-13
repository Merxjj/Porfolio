import { ArrowUp, Github, Linkedin } from 'lucide-react';
import { profile } from '../data/profile';
import { LeetCodeIcon } from './BrandIcons';

const footerLinks = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' }
];

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div className="footer-left">
          <div className="footer-name">{profile.name}</div>
          <div className="footer-copy">
            &copy; {new Date().getFullYear()} {profile.name}. Built with React &amp; Vite.
          </div>
        </div>

        <nav className="footer-nav" aria-label="Footer navigation">
          {footerLinks.map((link) => (
            <a key={link.href} href={link.href} className="nav-link">
              {link.label}
            </a>
          ))}
        </nav>

        <div className="footer-actions">
          <a
            href={profile.links.github.url}
            target="_blank"
            rel="noopener noreferrer"
            className="social-link"
            aria-label="GitHub"
          >
            <Github size={17} aria-hidden="true" />
          </a>

          <a
            href={profile.links.linkedin.url}
            target="_blank"
            rel="noopener noreferrer"
            className="social-link"
            aria-label="LinkedIn"
          >
            <Linkedin size={17} aria-hidden="true" />
          </a>

          <a
            href={profile.links.leetcode.url}
            target="_blank"
            rel="noopener noreferrer"
            className="social-link"
            aria-label="LeetCode"
          >
            <LeetCodeIcon size={17} />
          </a>

          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={scrollToTop}
            aria-label="Back to top"
          >
            <ArrowUp size={14} aria-hidden="true" />
            <span>Top</span>
          </button>
        </div>
      </div>
    </footer>
  );
}
