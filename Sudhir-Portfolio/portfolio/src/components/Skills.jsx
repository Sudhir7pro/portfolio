import Section from './Section';
import { skillGroups } from '../data/profile';

function spotlight(e) {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`);
}

export default function Skills() {
  return (
    <Section id="skills" index="02" eyebrow="Skills" title="The toolkit." lead="Backend-first, comfortable across the stack.">
      <div className="skills">
        {skillGroups.map((g, i) => (
          <article key={g.title} className="card skill" data-reveal style={{ '--stagger': `${i * 80}ms` }} onMouseMove={spotlight}>
            <div className="skill__head">
              <span className="skill__icon mono" aria-hidden="true">{g.icon}</span>
              <h3>{g.title}</h3>
              <span className="skill__count mono">{String(g.items.length).padStart(2, '0')}</span>
            </div>
            <ul className="chips">
              {g.items.map((s) => <li key={s} className="chip">{s}</li>)}
            </ul>
          </article>
        ))}
      </div>
    </Section>
  );
}
