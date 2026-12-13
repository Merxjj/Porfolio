import { skillCategories } from '../data/skills';

export default function Skills() {
  return (
    <section id="skills" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">02 / Technical Skills</span>
          <h2 className="section-title">Tools &amp; Technologies</h2>
          <p className="section-subtitle">
            Languages, backend frameworks, databases, and core computer science subjects I work with.
          </p>
        </div>

        <div className="skills-grid">
          {skillCategories.map((category) => (
            <article key={category.id} className="card card-interactive">
              <h3 className="skill-card-title">{category.title}</h3>
              <ul className="skill-tags" aria-label={category.title}>
                {category.items.map((skill) => (
                  <li key={skill} className="tag">
                    {skill}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
