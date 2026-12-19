import { useEffect, useState } from 'react';
import { Code2, ExternalLink, Github, Linkedin, RefreshCw } from 'lucide-react';
import { PROFILE } from '../data/profile';

interface GitHubRepo {
  id: number;
  name: string;
  description: string | null;
  language: string | null;
  html_url: string;
  updated_at: string;
}

const CACHE_KEY = 'mn_github_repos_v1';
const CACHE_TTL_MS = 15 * 60 * 1000;

export function GitHubProfile() {
  const [repos, setRepos] = useState<GitHubRepo[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;

    async function loadRepos() {
      try {
        const cachedRaw = sessionStorage.getItem(CACHE_KEY);
        if (cachedRaw) {
          const cached = JSON.parse(cachedRaw) as { timestamp: number; data: GitHubRepo[] };
          if (Date.now() - cached.timestamp < CACHE_TTL_MS) {
            if (active) {
              setRepos(cached.data);
              setLoading(false);
            }
            return;
          }
        }

        const res = await fetch(
          `https://api.github.com/users/${PROFILE.links.githubUsername}/repos?sort=updated&per_page=6`,
          { headers: { Accept: 'application/vnd.github+json' } },
        );

        if (!res.ok) {
          throw new Error(`GitHub API returned ${res.status}`);
        }

        const data = (await res.json()) as GitHubRepo[];
        sessionStorage.setItem(CACHE_KEY, JSON.stringify({ timestamp: Date.now(), data }));

        if (active) {
          setRepos(data);
          setError(null);
        }
      } catch {
        if (active) {
          setError('Unable to load live repository feed right now.');
        }
      } finally {
        if (active) setLoading(false);
      }
    }

    loadRepos();
    return () => {
      active = false;
    };
  }, []);

  return (
    <section
      id="github"
      className="relative scroll-mt-24 py-14 sm:py-20 px-4 sm:px-6 border-t border-stroke/60"
    >
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between mb-8">
          <div>
            <h2 className="font-display text-2xl sm:text-4xl font-bold uppercase tracking-tight">
              <span className="text-text">Code. Build. </span>
              <span className="text-accent-gradient">Improve.</span>
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={PROFILE.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-accent-gradient px-5 py-2.5 text-xs font-semibold text-[#0A0A0A] transition-transform hover:scale-[1.03]"
            >
              <Github className="h-4 w-4" />
              GitHub Profile
            </a>
            <a
              href={PROFILE.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-stroke bg-surface px-5 py-2.5 text-xs font-medium text-text hover:border-accent/50 transition-colors"
            >
              <Linkedin className="h-4 w-4 text-accent" />
              LinkedIn Profile
            </a>
          </div>
        </div>

        {/* Loading State */}
        {loading && (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3].map((n) => (
              <div
                key={n}
                className="h-40 animate-pulse rounded-2xl border border-stroke bg-surface/60 p-5"
              />
            ))}
          </div>
        )}

        {/* Error / Fallback State */}
        {!loading && error && (
          <div className="rounded-2xl border border-stroke bg-surface/60 p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="flex items-center gap-3 text-sm text-muted">
              <RefreshCw className="h-4 w-4 text-accent shrink-0" />
              <span>{error} Explore all repositories directly on GitHub.</span>
            </div>
            <a
              href={PROFILE.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-accent hover:underline"
            >
              Open github.com/{PROFILE.links.githubUsername}
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        )}

        {/* Empty State */}
        {!loading && !error && repos.length === 0 && (
          <div className="rounded-2xl border border-stroke bg-surface/60 p-6 text-sm text-muted">
            No public repositories returned yet. Visit{' '}
            <a
              href={PROFILE.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent underline"
            >
              GitHub
            </a>{' '}
            for updates.
          </div>
        )}

        {/* Public Repository Cards */}
        {!loading && !error && repos.length > 0 && (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {repos.map((repo) => (
              <a
                key={repo.id}
                href={repo.html_url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex h-full flex-col justify-between rounded-2xl border border-stroke bg-surface/70 p-5 transition-all hover:border-accent/45 hover:bg-surface"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex min-w-0 items-center gap-2 text-text group-hover:text-accent transition-colors">
                      <Code2 className="h-4 w-4 text-accent shrink-0" />
                      <h3 className="truncate text-sm font-semibold">{repo.name}</h3>
                    </div>
                    <ExternalLink className="h-3.5 w-3.5 text-muted group-hover:text-accent shrink-0" />
                  </div>
                  <p className="mt-2.5 text-xs leading-relaxed text-muted line-clamp-3">
                    {repo.description || 'Public repository on GitHub.'}
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-stroke/70 pt-3 text-[11px] text-muted">
                  <span className="font-mono text-accent/90">
                    {repo.language || 'Documentation / Multi-stack'}
                  </span>
                  <span>View Repo</span>
                </div>
              </a>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
