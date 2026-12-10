import Section from './Section';
import { profile, projects } from '../data/profile';
import { matchRepo } from '../hooks/useGitHub';
import { ExternalIcon, GitHubIcon } from './Icons';

function Preview({ project, index }) {
  if (project.image) {
    return <img src={project.image} alt={`${project.name} screenshot`} loading="lazy" width="800" height="500" />;
  }
  // Styled placeholder until a real screenshot is added (see src/data/profile.js)
  return (
    <div className="preview" role="img" aria-label={`Screenshot placeholder for ${project.name}`}>
      <div className="preview__bar"><i /><i /><i /></div>
      <div className="preview__body">
        <span className="preview__num mono">0{index + 1}</span>
        <span className="preview__name">{project.name}</span>
        <span className="preview__note mono">screenshot coming soon</span>
      </div>
    </div>
  );
}

export default function Projects({ repos }) {
  return (
    <Section id="projects" index="03" eyebrow="Projects" title="Featured work." lead="Selected projects — real code, real problems.">
      <div className="projects">
        {projects.map((p, i) => {
          const repo = matchRepo(repos, p.repoMatch);
          const codeUrl = repo ? repo.html_url : `${profile.github}?tab=repositories`;
          return (
            <article key={p.name} className={`card project ${i === 0 ? 'project--feature' : ''}`} data-reveal>
              <div className="project__media"><Preview project={p} index={i} /></div>
              <div className="project__body">
                <div className="project__meta mono">
                  <span>0{i + 1}</span>
                  {p.status && <span className="tag">{p.status}</span>}
                </div>
                <h3>{p.name}</h3>
                <p className="project__tagline">{p.tagline}</p>
                <p className="project__desc">{p.description}</p>
                <ul className="chips chips--sm">
                  {p.tech.map((t) => <li key={t} className="chip">{t}</li>)}
                </ul>
                <div className="project__actions">
                  <a href={codeUrl} target="_blank" rel="noopener noreferrer" className="btn btn--sm btn--ghost">
                    <GitHubIcon /> {repo ? 'View code' : 'Repositories'}
                  </a>
                  {p.liveUrl ? (
                    <a href={p.liveUrl} target="_blank" rel="noopener noreferrer" className="btn btn--sm btn--primary">
                      Live demo <ExternalIcon />
                    </a>
                  ) : (
                    <span className="btn btn--sm btn--disabled" aria-disabled="true">Demo coming soon</span>
                  )}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </Section>
  );
}
