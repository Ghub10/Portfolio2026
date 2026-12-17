import { automationProjects } from './automationProjects.js';
import './AutomationProjects.css';

export default function AutomationProjects() {
  return (
    <section className="auto-projects" aria-labelledby="auto-projects-title">
      <h3 id="auto-projects-title" className="auto-projects__title">Robotics &amp; Automation</h3>
      <div className="auto-projects__grid">
        {automationProjects.map((p) => (
          <article key={p.id} className="auto-card">
            <a className="auto-card__media" href={p.demo} aria-label={`Try the ${p.title} simulation`}>
              <img src={p.image} alt={p.imageAlt} loading="lazy" width="1280" height="720" />
              <span className="auto-card__play" aria-hidden="true">▶ Try it</span>
            </a>
            <div className="auto-card__body">
              <span className="auto-card__label">{p.label}</span>
              <h4 className="auto-card__name">{p.title}</h4>
              <p className="auto-card__desc">{p.description}</p>
              <ul className="auto-card__tags" aria-label="Skills">
                {p.tags.map((t) => <li key={t}>{t}</li>)}
              </ul>
              <div className="auto-card__links">
                <a className="auto-btn auto-btn--primary" href={p.demo}>Try the simulation</a>
                <a className="auto-btn" href={p.video} target="_blank" rel="noopener">Watch video</a>
                <a className="auto-btn" href={p.pdf} target="_blank" rel="noopener">{p.pdfLabel}</a>
                {p.github && <a className="auto-btn" href={p.github} target="_blank" rel="noopener">GitHub</a>}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
