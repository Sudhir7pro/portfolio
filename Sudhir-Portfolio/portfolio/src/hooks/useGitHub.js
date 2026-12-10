import { useEffect, useState } from 'react';

const API = 'https://api.github.com';
const CACHE_KEY = 'gh-cache-v1';
const CACHE_TTL = 1000 * 60 * 30; // 30 min — keeps us well under the 60 req/hr unauthenticated limit

function readCache(user) {
  try {
    const c = JSON.parse(sessionStorage.getItem(CACHE_KEY) || 'null');
    if (c && c.user === user && Date.now() - c.at < CACHE_TTL) return c.data;
  } catch (e) { /* storage unavailable */ }
  return null;
}
function writeCache(user, data) {
  try { sessionStorage.setItem(CACHE_KEY, JSON.stringify({ user, at: Date.now(), data })); } catch (e) { /* ignore */ }
}

/**
 * Fetches the real public profile + repositories of a GitHub user.
 * Public endpoints only — no token, nothing secret in the bundle.
 */
export function useGitHub(user) {
  const [state, setState] = useState(() => {
    const cached = readCache(user);
    return cached ? { status: 'ready', ...cached } : { status: 'loading', profile: null, repos: [] };
  });

  useEffect(() => {
    if (state.status === 'ready') return;
    const ctrl = new AbortController();
    const opts = { signal: ctrl.signal, headers: { Accept: 'application/vnd.github+json' } };

    Promise.all([
      fetch(`${API}/users/${user}`, opts),
      fetch(`${API}/users/${user}/repos?per_page=100&sort=updated`, opts),
    ])
      .then(async ([p, r]) => {
        if (!p.ok || !r.ok) {
          const limited = p.status === 403 || r.status === 403 || p.status === 429;
          throw new Error(limited ? 'rate' : 'http');
        }
        const profile = await p.json();
        const repos = (await r.json())
          .filter((x) => !x.fork)
          .sort((a, b) => new Date(b.pushed_at) - new Date(a.pushed_at));
        const data = { profile, repos };
        writeCache(user, data);
        setState({ status: 'ready', ...data });
      })
      .catch((e) => {
        if (e.name === 'AbortError') return;
        setState({ status: 'error', reason: e.message, profile: null, repos: [] });
      });

    return () => ctrl.abort();
  }, [user]); // eslint-disable-line react-hooks/exhaustive-deps

  return state;
}

/** Find the repo that best matches a project's keywords. */
export function matchRepo(repos, keywords = []) {
  const norm = (s) => (s || '').toLowerCase().replace(/[^a-z0-9]/g, '');
  for (const k of keywords) {
    const hit = repos.find((r) => norm(r.name).includes(norm(k)));
    if (hit) return hit;
  }
  return null;
}
