import Section from './Section';
import { about } from '../data/profile';

export default function About() {
  return (
    <Section id="about" index="01" eyebrow="About" title="Engineer in the making, builder by habit.">
      <div className="about">
        <div className="about__text" data-reveal>
          {about.paragraphs.map((p, i) => <p key={i}>{p}</p>)}
          <div className="about__goal">
            <span className="mono">Career goal</span>
            <p>{about.goal}</p>
          </div>
        </div>

        <div className="about__side">
          <dl className="facts" data-reveal>
            {about.facts.map((f) => (
              <div key={f.label} className="fact">
                <dt>{f.label}</dt>
                <dd>{f.value}</dd>
              </div>
            ))}
          </dl>
          <div className="mindset card" data-reveal>
            <h3 className="mono">Developer mindset</h3>
            <ol>
              {about.mindset.map((m) => (
                <li key={m.k}><strong>{m.k}</strong><span>{m.v}</span></li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </Section>
  );
}
