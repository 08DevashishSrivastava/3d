/**
 * Build-time GitHub synchronization script.
 * Optional GITHUB_TOKEN may be provided via server/CI environment variable only.
 * Usage: node scripts/sync-github.mjs
 */
import fs from 'node:fs/promises'
import path from 'node:path'

const USER = '08DevashishSrivastava'
const TOKEN = process.env.GITHUB_TOKEN || ''

const headers = {
  'User-Agent': 'Devashish-Portfolio-Build-Sync',
  Accept: 'application/vnd.github+json',
  ...(TOKEN ? { Authorization: `Bearer ${TOKEN}` } : {}),
}

async function fetchAllRepos() {
  const repos = []
  let page = 1
  while (page <= 5) {
    const res = await fetch(
      `https://api.github.com/users/${USER}/repos?per_page=100&page=${page}&sort=updated`,
      { headers }
    )
    if (!res.ok) {
      console.warn(`[sync-github] HTTP ${res.status} — keeping existing local fallback data.`)
      return null
    }
    const batch = await res.json()
    if (!Array.isArray(batch) || batch.length === 0) break
    repos.push(...batch)
    if (batch.length < 100) break
    page += 1
  }
  return repos
}

const repos = await fetchAllRepos()
if (repos) {
  const out = repos.map((r) => ({
    name: r.name,
    html_url: r.html_url,
    description: r.description,
    homepage: r.homepage,
    language: r.language,
    topics: r.topics || [],
    fork: Boolean(r.fork),
    archived: Boolean(r.archived),
    updated_at: r.updated_at,
  }))
  const outPath = path.resolve('src/data/githubSnapshot.json')
  await fs.writeFile(outPath, JSON.stringify(out, null, 2), 'utf-8')
  console.log(`[sync-github] Synced ${out.length} repositories to ${outPath}`)
}
