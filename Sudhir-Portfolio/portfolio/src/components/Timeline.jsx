import Section from './Section';
import { certifications, timeline } from '../data/profile';

export default function Timeline() {
  return (
    <Section id="experience" index="05" eyebrow="Experience & Education" title="The path so far.">
      <div className="experience">
        <ol className="timeline">
          {timeline.map((t) => (
            <li key={t.title} className="tl" data-reveal>
              <span className="tl__dot" aria-hidden="true" />
              <p className="tl__when mono">{t.when}</p>
              <h3>{t.title}</h3>
              <p className="tl__org">{t.org}</p>
              {t.badge && <span className="tag tag--accent">{t.badge}</span>}
              <ul>{t.points.map((p) => <li key={p}>{p}</li>)}</ul>
            </li>
          ))}
        </ol>

        <aside className="certs" aria-labelledby="certs-title">
          <h3 id="certs-title" className="mono certs__title" data-reveal>Certifications</h3>
          {certifications.map((c) => (
            <div key={c.name} className="card cert" data-reveal>
              <span className="cert__badge" aria-hidden="true">✦</span>
              <div>
                <h4>{c.name}</h4>
                <p>{c.issuer}{c.year && ` · ${c.year}`}</p>
              </div>
            </div>
          ))}
        </aside>
      </div>
    </Section>
  );
}
