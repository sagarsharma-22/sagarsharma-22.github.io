/**
 * Publish dist/ to a permanent public HTTPS URL on deed.page (no account needed).
 * Uses SPA mode so client-side routes like /smartphones/sagar-ultra work on reload.
 *
 * Usage: npm run build && npm run deploy:deed
 */
import { readdir, readFile, mkdir, writeFile } from 'node:fs/promises'
import { join, relative, sep } from 'node:path'
import { homedir } from 'node:os'

const slug = process.env.DEED_SLUG || 'sagar-phones'
const tokenPath = join(homedir(), '.config', 'deed-page', 'token')
const dist = join(process.cwd(), 'dist')

let token = process.env.DEED_TOKEN
if (!token) {
  try { token = (await readFile(tokenPath, 'utf8')).trim() } catch {}
}

async function collect(dir, list = []) {
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const full = join(dir, e.name)
    if (e.isDirectory()) await collect(full, list)
    else if (e.isFile() && !e.name.startsWith('.') && e.name !== '404.html' && !e.name.includes('bundle-check') && e.name !== 'sagar-preview.html') {
      list.push({ full, path: relative(dist, full).split(sep).join('/') })
    }
  }
  return list
}

const files = {}
for (const f of await collect(dist)) {
  const buf = await readFile(f.full)
  const isText = /\.(html|css|js|svg|json|txt|xml|webmanifest)$/i.test(f.path)
  files[f.path] = isText ? buf.toString('utf8') : { base64: buf.toString('base64') }
}

const res = await fetch(`https://deed.page/v1/sites?slug=${encodeURIComponent(slug)}&spa=1&ref=opencode`, {
  method: 'PUT',
  headers: {
    'Content-Type': 'application/json',
    'X-Client': 'OpenCode',
    'X-Spa': '1',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  },
  body: JSON.stringify({ files }),
})
const text = await res.text()
if (!res.ok) throw new Error(`Deploy failed (${res.status}): ${text.slice(0, 600)}`)

const data = JSON.parse(text)
if (data.token) {
  await mkdir(join(homedir(), '.config', 'deed-page'), { recursive: true })
  await writeFile(tokenPath, data.token, { mode: 0o600 })
}

console.log('LIVE URL: ' + data.url)
console.log('VERSION: ' + data.version + ' | FILES: ' + data.files + ' | PERMANENT: ' + data.permanent)
if (data.badge?.message_for_user) console.log('NOTE: ' + data.badge.message_for_user)
