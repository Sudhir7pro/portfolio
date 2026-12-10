import { useMemo, useState } from 'react';
import Section from './Section';
import { profile as me } from '../data/profile';
import { ExternalIcon, ForkIcon, GitHubIcon, RepoIcon, StarIcon } from './Icons';

const LANG_COLORS = {
  Java: '#b07219', JavaScript: '#f1e05a', Python: '#3572A5', HTML: '#e34c26', CSS: '#563d7c',
  C: '#555555', 'C++': '#f34b7d', TypeScript: '#3178c6', Shell: '#89e051', Jupyter: '#DA5B0B',
};

function timeAgo(iso) {
  const s = (Date.now() - new Date(iso)) / 1000;
  const units = [[31536000, 'year'], [2592000, 'month'], [604800, 'week'], [86400, 'day'], [3600, 'hour'], [60, 'minute']];
  for (const [sec, name] of units) {
    const v = Math.floor(s / sec);
    if (v >= 1) return `${v} ${name}${v > 1 ? 's' : ''} ago`;
  }
  return 'just now';
}

function Skeleton() {
  return (
    <div className="repos" aria-busy="true" aria-label="Loading repositories">
      {Array.from({ length: 6 }).map((_, i) => (
        <div key={i} className="card repo repo--skeleton">
          <span className="sk sk--title" /><span className="sk" /><span className="sk sk--short" />
        </div>
      ))}
    </div>
  );
}

export default function GitHubSection({ gh }) {
  const [showAll, setShowAll] = useState(false);
  const [lang, setLang] = useState('All');
  const [graphOk, setGraphOk] = useState(true);
  const { status, profile, repos } = gh;

  const stats = useMemo(() => {
    const langs = {};
    let stars = 0, forks = 0;
    repos.forEach((r) => {
      stars += r.stargazers_count;
      forks += r.forks_count;
      if (r.language) langs[r.language] = (langs[r.language] || 0) + 1;
    });
    const top = Object.entries(langs).sort((a, b) => b[1] - a[1]);
    return { stars, forks, top };
  }, [repos]);

  const filtered = lang === 'All' ? repos : repos.filter((r) => r.language === lang);
  const visible = showAll ? filtered : filtered.slice(0, 6);

  return (
    <Section id="github" index="04" eyebrow="GitHub" title="Live from GitHub." lead="Pulled in real time from the GitHub REST API — nothing here is hard-coded.">
      {status === 'loading' && (
        <>
          <div className="gh-profile card gh-profile--skeleton" aria-hidden="true"><span className="sk sk--avatar" /><span className="sk sk--title" /></div>
          <Skeleton />
        </>
      )}

      {status === 'error' && (
        <div className="card gh-error" role="status" data-reveal>
          <p>
            {gh.reason === 'rate'
              ? "GitHub's public API rate limit was reached for your network. Live data will be back shortly."
              : "Couldn't reach GitHub right now."}
          </p>
          <a href={me.github} target="_blank" rel="noopener noreferrer" className="btn btn--primary btn--sm">
            <GitHubIcon /> Open my GitHub profile
          </a>
        </div>
      )}

      {status === 'ready' && profile && (
        <>
          <div className="gh-profile card" data-reveal>
            <img src={profile.avatar_url} alt="" width="64" height="64" loading="lazy" />
            <div className="gh-profile__id">
              <h3>{profile.name || profile.login}</h3>
              <a href={profile.html_url} target="_blank" rel="noopener noreferrer" className="mono">@{profile.login}</a>
              {profile.bio && <p>{profile.bio}</p>}
            </div>
            <dl className="gh-stats">
              <div><dt>Public repos</dt><dd>{profile.public_repos}</dd></div>
              <div><dt>Followers</dt><dd>{profile.followers}</dd></div>
              <div><dt>Total stars</dt><dd>{stats.stars}</dd></div>
              <div><dt>Forks</dt><dd>{stats.forks}</dd></div>
            </dl>
          </div>

          {graphOk && (
            <figure className="card gh-graph" data-reveal>
              <figcaption className="mono">Contribution activity — last 12 months</figcaption>
              <div className="gh-graph__scroll">
                <img
                  src={`https://ghchart.rshah.org/7c5cff/${me.githubUser}`}
                  alt={`GitHub contribution chart for ${me.githubUser}`}
                  loading="lazy"
                  onError={() => setGraphOk(false)}
                />
              </div>
            </figure>
          )}

          {stats.top.length > 0 && (
            <div className="filters" role="group" aria-label="Filter repositories by language" data-reveal>
              {['All', ...stats.top.map(([l]) => l)].map((l) => (
                <button key={l} className={`filter ${lang === l ? 'is-active' : ''}`} onClick={() => { setLang(l); setShowAll(false); }} aria-pressed={lang === l}>
                  {l !== 'All' && <i style={{ background: LANG_COLORS[l] || '#8b8b8b' }} />}
                  {l}
                </button>
              ))}
            </div>
          )}

          {repos.length === 0 ? (
            <p className="empty">No public repositories yet.</p>
          ) : (
            <div className="repos">
              {visible.map((r) => (
                <a key={r.id} href={r.html_url} target="_blank" rel="noopener noreferrer" className="card repo">
                  <div className="repo__head">
                    <RepoIcon />
                    <h3>{r.name}</h3>
                    <ExternalIcon className="repo__ext" />
                  </div>
                  <p>{r.description || 'No description provided.'}</p>
                  <div className="repo__meta mono">
                    {r.language && (<span><i style={{ background: LANG_COLORS[r.language] || '#8b8b8b' }} />{r.language}</span>)}
                    <span aria-label={`${r.stargazers_count} stars`}><StarIcon width="14" height="14" />{r.stargazers_count}</span>
                    <span aria-label={`${r.forks_count} forks`}><ForkIcon width="14" height="14" />{r.forks_count}</span>
                    <span className="repo__time">Updated {timeAgo(r.pushed_at)}</span>
                  </div>
                </a>
              ))}
            </div>
          )}

          <div className="gh-actions">
            {filtered.length > 6 && (
              <button className="btn btn--ghost" onClick={() => setShowAll((s) => !s)}>
                {showAll ? 'Show fewer' : `Show all ${filtered.length}`}
              </button>
            )}
            <a href={`${me.github}?tab=repositories`} target="_blank" rel="noopener noreferrer" className="btn btn--primary">
              <GitHubIcon /> View all repositories
            </a>
          </div>
        </>
      )}
    </Section>
  );
}
