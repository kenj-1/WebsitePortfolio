/**
 * Lightweight, rate-limit-safe GitHub REST API helper for `<LinkPreview variant="github" />`.
 *
 * - Only fetches on hover intent (never on page load).
 * - Caches results in memory + `sessionStorage` with a 30-minute TTL.
 * - Deduplicates in-flight requests.
 * - Returns `null` on offline / rate-limit / error so callers always keep local fallbacks.
 */

const CACHE_PREFIX = 'kenji_gh_preview_v1:';
const CACHE_TTL_MS = 30 * 60 * 1000; // 30 minutes

const memoryCache = new Map();
const inFlightRequests = new Map();

export const GITHUB_LANG_COLORS = {
  JavaScript: '#f1e05a',
  TypeScript: '#3178c6',
  Python: '#3572A5',
  Java: '#b07219',
  Kotlin: '#A97BFF',
  HTML: '#e34c26',
  CSS: '#563d7c',
  C: '#555555',
  'C++': '#f34b7d',
  Shell: '#89e051',
  Jupyter: '#DA5B0B',
};

/**
 * Parses a GitHub profile or repository URL into a descriptor object.
 */
export function parseGitHubUrl(rawUrl) {
  if (typeof rawUrl !== 'string') return null;
  try {
    const parsed = new URL(rawUrl);
    if (!/(^|\.)github\.com$/i.test(parsed.hostname)) return null;
    const segments = parsed.pathname.split('/').filter(Boolean);
    if (segments.length === 0) return null;

    const owner = segments[0];
    if (segments.length === 1) {
      return {
        kind: 'user',
        owner,
        cacheKey: `user:${owner.toLowerCase()}`,
        apiUrl: `https://api.github.com/users/${encodeURIComponent(owner)}`,
      };
    }

    const repo = segments[1].replace(/\.git$/i, '');
    if (!repo) return null;

    return {
      kind: 'repo',
      owner,
      repo,
      cacheKey: `repo:${owner.toLowerCase()}/${repo.toLowerCase()}`,
      apiUrl: `https://api.github.com/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repo)}`,
    };
  } catch {
    return null;
  }
}

export function formatShortMonthYear(isoString) {
  if (!isoString) return '';
  try {
    const date = new Date(isoString);
    if (Number.isNaN(date.getTime())) return '';
    return date.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
  } catch {
    return '';
  }
}

function readCache(cacheKey) {
  const now = Date.now();
  const memEntry = memoryCache.get(cacheKey);
  if (memEntry && now - memEntry.timestamp < CACHE_TTL_MS) {
    return memEntry.data;
  }
  try {
    const raw = sessionStorage.getItem(CACHE_PREFIX + cacheKey);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (parsed && now - parsed.timestamp < CACHE_TTL_MS) {
      memoryCache.set(cacheKey, parsed);
      return parsed.data;
    }
    sessionStorage.removeItem(CACHE_PREFIX + cacheKey);
  } catch {
    /* sessionStorage unavailable */
  }
  return null;
}

function writeCache(cacheKey, data) {
  const entry = { timestamp: Date.now(), data };
  memoryCache.set(cacheKey, entry);
  try {
    sessionStorage.setItem(CACHE_PREFIX + cacheKey, JSON.stringify(entry));
  } catch {
    /* Ignore quota/storage errors */
  }
}

export function getCachedGitHubPreview(rawUrl) {
  const descriptor = parseGitHubUrl(rawUrl);
  if (!descriptor) return null;
  return readCache(descriptor.cacheKey);
}

/**
 * Lazily fetches public GitHub profile or repo metadata with caching & rate-limit safety.
 */
export async function fetchGitHubPreview(rawUrl) {
  const descriptor = parseGitHubUrl(rawUrl);
  if (!descriptor) return null;

  const cached = readCache(descriptor.cacheKey);
  if (cached) return cached;

  if (inFlightRequests.has(descriptor.cacheKey)) {
    return inFlightRequests.get(descriptor.cacheKey);
  }

  const request = (async () => {
    try {
      const response = await fetch(descriptor.apiUrl, {
        headers: { Accept: 'application/vnd.github+json' },
      });
      if (!response.ok) return null;
      const payload = await response.json();

      const normalized =
        descriptor.kind === 'user'
          ? {
              kind: 'user',
              login: payload.login || descriptor.owner,
              name: payload.name || payload.login || descriptor.owner,
              avatarUrl: payload.avatar_url || '',
              bio: payload.bio || '',
              publicRepos:
                typeof payload.public_repos === 'number' ? payload.public_repos : null,
              followers: typeof payload.followers === 'number' ? payload.followers : null,
            }
          : {
              kind: 'repo',
              fullName: payload.full_name || `${descriptor.owner}/${descriptor.repo}`,
              name: payload.name || descriptor.repo,
              description: payload.description || '',
              language: payload.language || '',
              stars:
                typeof payload.stargazers_count === 'number'
                  ? payload.stargazers_count
                  : null,
              forks: typeof payload.forks_count === 'number' ? payload.forks_count : null,
              updatedAt: payload.pushed_at || payload.updated_at || '',
            };

      writeCache(descriptor.cacheKey, normalized);
      return normalized;
    } catch {
      return null;
    } finally {
      inFlightRequests.delete(descriptor.cacheKey);
    }
  })();

  inFlightRequests.set(descriptor.cacheKey, request);
  return request;
}
