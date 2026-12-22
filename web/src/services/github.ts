import { VERIFIED_PROJECTS, type ProjectItem } from '../data/projects'

const GITHUB_USER = '08DevashishSrivastava'
const CACHE_KEY = 'devashish_gh_repos_cache_v1'
const CACHE_TTL_MS = 30 * 60 * 1000 // 30 minutes

interface GitHubRepoSummary {
  name: string
  html_url: string
  description: string | null
  homepage: string | null
  language: string | null
  topics?: string[]
  updated_at: string
  fork: boolean
  archived: boolean
}

interface CachePayload {
  timestamp: number
  repos: GitHubRepoSummary[]
}

function readCache(): GitHubRepoSummary[] | null {
  try {
    const raw = localStorage.getItem(CACHE_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw) as CachePayload
    if (!parsed.timestamp || Date.now() - parsed.timestamp > CACHE_TTL_MS) return null
    return parsed.repos
  } catch {
    return null
  }
}

function writeCache(repos: GitHubRepoSummary[]) {
  try {
    const payload: CachePayload = { timestamp: Date.now(), repos }
    localStorage.setItem(CACHE_KEY, JSON.stringify(payload))
  } catch {
    // Ignore storage quota errors
  }
}

function normalizeUrl(url: string | null | undefined): string {
  return (url || '').trim().replace(/\/+$/, '').toLowerCase()
}

function isValidDemoUrl(url: string | null | undefined): url is string {
  if (!url) return false
  const trimmed = url.trim()
  return /^https?:\/\/.+/i.test(trimmed) && !trimmed.includes('github.com')
}

/**
 * Fetches paginated public repositories from GitHub REST API with caching and
 * rate-limit fallback. Never uses or exposes GitHub tokens in frontend JS, and
 * never fetches per-repo READMEs on every page visit.
 */
export async function syncProjectsWithGitHub(): Promise<{
  projects: ProjectItem[]
  syncedFromApi: boolean
  rateLimited: boolean
}> {
  // Start with build-time / verified fallback dataset
  const base = VERIFIED_PROJECTS.map((p) => ({ ...p }))

  try {
    let repos = readCache()
    if (!repos) {
      const collected: GitHubRepoSummary[] = []
      let page = 1
      while (page <= 5) {
        const res = await fetch(
          `https://api.github.com/users/${GITHUB_USER}/repos?per_page=100&page=${page}&sort=updated`,
          { headers: { Accept: 'application/vnd.github+json' } }
        )
        if (res.status === 403 || res.status === 429) {
          return { projects: base, syncedFromApi: false, rateLimited: true }
        }
        if (!res.ok) {
          return { projects: base, syncedFromApi: false, rateLimited: false }
        }
        const batch = (await res.json()) as GitHubRepoSummary[]
        if (!Array.isArray(batch) || batch.length === 0) break
        collected.push(...batch)
        if (batch.length < 100) break
        page += 1
      }
      repos = collected
      writeCache(repos)
    }

    // Deduplicate and enrich verified projects with live GitHub metadata (updatedAt, valid homepage)
    const byUrl = new Map<string, GitHubRepoSummary>()
    for (const r of repos) {
      if (r.fork || r.archived) continue
      byUrl.set(normalizeUrl(r.html_url), r)
    }

    const merged = base.map((p) => {
      const match = byUrl.get(normalizeUrl(p.githubUrl))
      if (!match) return p
      return {
        ...p,
        updatedAt: match.updated_at ? match.updated_at.slice(0, 10) : p.updatedAt,
        demoUrl: p.demoUrl || (isValidDemoUrl(match.homepage) ? match.homepage : undefined),
      }
    })

    // Sort: featuredOrder first, then secondary projects by updatedAt desc
    merged.sort((a, b) => {
      if (a.featured && !b.featured) return -1
      if (!a.featured && b.featured) return 1
      if (a.featured && b.featured) {
        return (a.featuredOrder ?? 99) - (b.featuredOrder ?? 99)
      }
      return (b.updatedAt || '').localeCompare(a.updatedAt || '')
    })

    return { projects: merged, syncedFromApi: true, rateLimited: false }
  } catch {
    return { projects: base, syncedFromApi: false, rateLimited: false }
  }
}
