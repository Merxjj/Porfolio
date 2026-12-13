import { ArrowRight, Download, Github, Linkedin, Mail } from 'lucide-react';
import { profile } from '../data/profile';
import { LeetCodeIcon } from './BrandIcons';

export default function Hero() {
  const { github, linkedin, leetcode } = profile.links;

  return (
    <section id="home" className="hero">
      <div className="container hero-grid">
        <div>
          <div className="hero-status">
            <span className="hero-status-dot" aria-hidden="true" />
            <span>B.Tech CSE &apos;27 &middot; {profile.location}</span>
          </div>

          <h1 className="hero-title">Hi, I&apos;m {profile.name}.</h1>
          <p className="hero-headline">{profile.role}</p>
          <p className="hero-intro">{profile.summary}</p>

          <div className="hero-cta">
            <a href="#projects" className="btn btn-primary">
              <span>View Projects</span>
              <ArrowRight size={16} aria-hidden="true" />
            </a>
            <a
              href={profile.resumeUrl}
              download="Meraj_Alam_Resume.pdf"
              className="btn btn-secondary"
            >
              <Download size={16} aria-hidden="true" />
              <span>Download Resume</span>
            </a>
          </div>

          <div className="hero-socials">
            <a
              href={github.url}
              target="_blank"
              rel="noopener noreferrer"
              className="social-link"
              aria-label="GitHub profile"
            >
              <Github size={17} aria-hidden="true" />
              <span>{github.configured ? 'GitHub' : 'GitHub (Configure)'}</span>
            </a>

            <a
              href={linkedin.url}
              target="_blank"
              rel="noopener noreferrer"
              className="social-link"
              aria-label="LinkedIn profile"
            >
              <Linkedin size={17} aria-hidden="true" />
              <span>{linkedin.configured ? 'LinkedIn' : 'LinkedIn (Configure)'}</span>
            </a>

            <a
              href={leetcode.url}
              target="_blank"
              rel="noopener noreferrer"
              className="social-link"
              aria-label="LeetCode profile"
            >
              <LeetCodeIcon size={17} />
              <span>LeetCode</span>
            </a>

            <a href={`mailto:${profile.contact.email}`} className="social-link" aria-label="Send email">
              <Mail size={17} aria-hidden="true" />
              <span>Email</span>
            </a>
          </div>
        </div>

        <aside className="hero-aside" aria-label="Profile portrait">
          <div className="hero-photo-card">
            <img
              src={profile.photoUrl}
              alt={`${profile.name} portrait`}
              className="hero-photo"
              width="360"
              height="400"
              fetchPriority="high"
            />
          </div>
        </aside>
      </div>
    </section>
  );
}
