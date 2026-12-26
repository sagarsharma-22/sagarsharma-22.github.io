/**
 * One-command GitHub Pages deploy for SAGAR (no local git binary required).
 * Publishes source to the repo root and the built dist/ to docs/, then points
 * GitHub Pages at main:/docs with .nojekyll and a custom 404 SPA fallback.
 *
 * Usage (PowerShell):
 *   $env:GITHUB_DEPLOY_TOKEN = "ghp_..."
 *   npm run build
 *   npm run deploy:github
 */
import { readdir, readFile } from 'node:fs/promises'
import { join, relative, posix, sep } from 'node:path'

const owner = process.env.GITHUB_OWNER || 'sagarsharma-22'
const repo = process.env.GITHUB_REPO || 'sagarsharma-22.github.io'
const token = process.env.GITHUB_DEPLOY_TOKEN || process.env.GITHUB_TOKEN

if (!token) {
  console.error('Set GITHUB_DEPLOY_TOKEN (a PAT with repo permissions) first.')
  process.exit(1)
}

const root = process.cwd()
const api = async (method, path, body) => {
  const res = await fetch(`https://api.github.com${path}`, {
    method,
    headers: {
      Authorization: `Bearer ${token}`,
      Accept: 'application/vnd.github+json',
      'X-GitHub-Api-Version': '2022-11-28',
      ...(body ? { 'Content-Type': 'application/json' } : {}),
    },
    body: body ? JSON.stringify(body) : undefined,
  })
  const text = await res.text()
  if (!res.ok) {
    const err = new Error(`${method} ${path} → ${res.status}: ${text.slice(0, 300)}`)
    err.status = res.status
    throw err
  }
  return text ? JSON.parse(text) : null
}

const ignore = new Set(['node_modules', 'dist', 'docs', '.git', '.DS_Store'])
const skip = (name) => ignore.has(name) || name.endsWith('.log') || name.endsWith('.local')

async function collect(dir, base = root, prefix = '', out = []) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    if (skip(entry.name)) continue
    const full = join(dir, entry.name)
    if (entry.isDirectory()) await collect(full, base, prefix, out)
    else if (entry.isFile()) {
      const rel = relative(base, full).split(sep).join('/')
      // The Actions workflow would conflict with branch-based Pages source.
      if (!prefix && rel === '.github/workflows/deploy.yml') continue
      out.push({ full, path: posix.join(prefix, rel) })
    }
  }
  return out
}

console.log(`Deploying SAGAR to https://github.com/${owner}/${repo} ...`)

try {
  await api('POST', '/user/repos', {
    name: repo,
    description: 'SAGAR — Innovation Beyond Limits. Premium smartphone brand website.',
    private: false,
    auto_init: false,
  })
  console.log('Created repository.')
} catch (e) {
  if (e.status !== 422) throw e
  console.log('Repository already exists; updating contents.')
}

// GitHub's Git Data API returns 409 on a brand-new repo with no commits yet.
let hasCommits = false
try {
  const commits = await api('GET', `/repos/${owner}/${repo}/commits?per_page=1`)
  hasCommits = Array.isArray(commits) && commits.length > 0
} catch (e) {
  if (e.status !== 409) throw e
}
if (!hasCommits) {
  await api('PUT', `/repos/${owner}/${repo}/contents/README.md`, {
    message: 'Initialize repository',
    content: Buffer.from('# SAGAR — Innovation Beyond Limits.\n').toString('base64'),
  })
  console.log('Created initial commit.')
}

const dist = join(root, 'dist')
const files = [
  ...(await collect(root)),
  ...(await collect(dist, dist, 'docs')),
]
console.log(`Uploading ${files.length} files (source + built docs/)...`)

const tree = []
for (const file of files) {
  const content = await readFile(file.full)
  const blob = await api('POST', `/repos/${owner}/${repo}/git/blobs`, {
    content: content.toString('base64'),
    encoding: 'base64',
  })
  tree.push({ path: file.path, mode: '100644', type: 'blob', sha: blob.sha })
}

const createdTree = await api('POST', `/repos/${owner}/${repo}/git/trees`, { tree })
const commit = await api('POST', `/repos/${owner}/${repo}/git/commits`, {
  message: 'Deploy SAGAR website to GitHub Pages',
  tree: createdTree.sha,
})

try {
  await api('POST', `/repos/${owner}/${repo}/git/refs`, {
    ref: 'refs/heads/main',
    sha: commit.sha,
  })
} catch (e) {
  if (e.status !== 422) throw e
  await api('PATCH', `/repos/${owner}/${repo}/git/refs/heads/main`, { sha: commit.sha, force: true })
}

await api('PUT', `/repos/${owner}/${repo}/pages`, {
  source: { branch: 'main', path: '/docs' },
  custom_404: true,
})
console.log('GitHub Pages set to main:/docs with custom 404 fallback.')
console.log(`Pushed ${commit.sha.slice(0, 7)} to main.`)
console.log(`Live site: https://${owner}.github.io/`)
