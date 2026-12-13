import { useState } from 'react';
import { Github, Linkedin, Mail, Send } from 'lucide-react';
import { profile } from '../data/profile';
import { LeetCodeIcon } from './BrandIcons';

export default function Contact() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();
    const subject = encodeURIComponent(`Portfolio Inquiry from ${name || 'Visitor'}`);
    const body = encodeURIComponent(
      `Name: ${name}\nReply-To: ${email}\n\nMessage:\n${message}`
    );
    window.location.href = `mailto:${profile.contact.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">07 / Contact</span>
          <h2 className="section-title">Get in Touch</h2>
          <p className="section-subtitle">
            Open to Software Development Engineer and Backend Engineering internship opportunities.
          </p>
        </div>

        <div className="contact-grid">
          <div className="contact-links">
            <a href={`mailto:${profile.contact.email}`} className="contact-item">
              <Mail size={20} className="contact-item-icon" aria-hidden="true" />
              <div>
                <div className="contact-item-label">Email</div>
                <div className="contact-item-value">
                  {profile.contact.email}
                  {!profile.contact.emailConfigured ? ' (Placeholder)' : ''}
                </div>
              </div>
            </a>

            <a
              href={profile.links.linkedin.url}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-item"
            >
              <Linkedin size={20} className="contact-item-icon" aria-hidden="true" />
              <div>
                <div className="contact-item-label">LinkedIn</div>
                <div className="contact-item-value">
                  {profile.links.linkedin.configured
                    ? profile.links.linkedin.handle
                    : 'Configure in src/data/profile.js'}
                </div>
              </div>
            </a>

            <a
              href={profile.links.github.url}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-item"
            >
              <Github size={20} className="contact-item-icon" aria-hidden="true" />
              <div>
                <div className="contact-item-label">GitHub</div>
                <div className="contact-item-value">
                  {profile.links.github.configured
                    ? profile.links.github.handle
                    : 'Configure in src/data/profile.js'}
                </div>
              </div>
            </a>

            <a
              href={profile.links.leetcode.url}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-item"
            >
              <span className="contact-item-icon" aria-hidden="true">
                <LeetCodeIcon size={20} />
              </span>
              <div>
                <div className="contact-item-label">LeetCode</div>
                <div className="contact-item-value">{profile.links.leetcode.handle}</div>
              </div>
            </a>
          </div>

          <form className="card contact-form" onSubmit={handleSubmit}>
            <div className="form-field">
              <label htmlFor="contact-name" className="form-label">
                Name
              </label>
              <input
                id="contact-name"
                type="text"
                className="form-input"
                placeholder="Your name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>

            <div className="form-field">
              <label htmlFor="contact-email" className="form-label">
                Email
              </label>
              <input
                id="contact-email"
                type="email"
                className="form-input"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="form-field">
              <label htmlFor="contact-message" className="form-label">
                Message
              </label>
              <textarea
                id="contact-message"
                className="form-textarea"
                placeholder="Write your message..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                required
              />
            </div>

            <div>
              <button type="submit" className="btn btn-primary">
                <Send size={15} aria-hidden="true" />
                <span>Compose Email</span>
              </button>
            </div>

            <p className="form-note">
              This form opens your default email client via <code>mailto:</code> to send the message
              directly.
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
