import { profile } from '../data/profile';

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">01 / About</span>
          <h2 className="section-title">Engineering Background</h2>
        </div>

        <div className="about-grid">
          <div className="about-copy">
            {profile.about.paragraphs.map((text, index) => (
              <p key={index}>{text}</p>
            ))}
          </div>

          <div className="about-highlights">
            {profile.about.highlights.map((item) => (
              <div key={item.label} className="highlight-item">
                <div className="highlight-label">{item.label}</div>
                <div className="highlight-value">{item.value}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
