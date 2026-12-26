/**
 * Anonymous Netlify Drop deploy for the SAGAR production build.
 * Publishes dist/ to a live *.netlify.app URL without needing an account.
 * Claim it later at https://app.netlify.com/drop/<subdomain> to make it permanent.
 */
import { createHash } from 'node:crypto'
import { readdir, readFile } from 'node:fs/promises'
import { join, relative, posix, sep } from 'node:path'

const api = 'https://api.netlify.com/api/v1'
const dist = join(process.cwd(), 'dist')
const headers = {
  Referer: 'https://app.netlify.com',
  'User-Agent': 'netlify-cli/1.0.0',
}

const request = async (method, path, body, extra = {}) => {
  const res = await fetch(`${api}${path}`, {
    method,
    headers: {
      ...headers,
      ...(body && !(body instanceof Uint8Array) ? { 'Content-Type': 'application/json' } : {}),
      ...extra,
    },
    body: body ? (body instanceof Uint8Array ? body : JSON.stringify(body)) : undefined,
  })
  const text = await res.text()
  if (!res.ok) throw new Error(`${method} ${path} → ${res.status}: ${text.slice(0, 400)}`)
  return text ? JSON.parse(text) : {}
}

async function collect(dir, out = []) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name)
    if (entry.isDirectory()) await collect(full, out)
    else if (entry.isFile()) {
      const webPath = '/' + relative(dist, full).split(sep).join('/')
      out.push({ full, webPath, content: await readFile(full) })
    }
  }
  return out
}

const files = await collect(dist)
console.log(`Preparing ${files.length} built files...`)

const filesDigest = {}
const byHash = new Map()
for (const f of files) {
  const sha = createHash('sha1').update(f.content).digest('hex')
  filesDigest[f.webPath] = sha
  byHash.set(sha, f)
}

const { token } = await request('POST', '/drop/token', {})
const drop = await request('POST', '/drop', { files: filesDigest, token })
const { id: siteId, deploy_id: deployId, subdomain, required = [], url: dropUrl } = drop
console.log(`Created drop: ${subdomain} (${required.length} files to upload)`)

// `required` contains SHA-1 hashes of files Netlify doesn't have yet.
const uploads = required.map((item) => byHash.get(item) || (item.startsWith('/') ? files.find((f) => f.webPath === item) : null)).filter(Boolean)
console.log('Uploading:', uploads.map((f) => f.webPath).join(', '))

const concurrency = 6
const queue = uploads.slice()
await Promise.all(Array.from({ length: concurrency }, async () => {
  while (queue.length) {
    const f = queue.shift()
    await request('PUT', `/deploys/${deployId}/files${encodeURI(f.webPath)}`, new Uint8Array(f.content), {
      'Content-Type': 'application/octet-stream',
      Authorization: `Bearer ${token}`,
    })
  }
}))

console.log('Waiting for deploy to go live...')
let ready = false
for (let i = 0; i < 45; i++) {
  for (const path of [`/deploys/${deployId}`, `/sites/${siteId}/deploys/${deployId}`]) {
    try {
      const status = await request('GET', path, undefined, { Authorization: `Bearer ${token}` })
      console.log('Status', path, status.state, status.error_message || '')
      if (status.state === 'ready') { ready = true; break }
      if (status.state === 'error') throw new Error(status.error_message || 'Deploy failed')
    } catch (e) {
      if (e.message.includes('Deploy failed')) throw e
      console.log('Poll error', path, e.message.slice(0, 120))
    }
  }
  if (ready) break
  await new Promise((r) => setTimeout(r, 2000))
}
if (dropUrl) console.log('Drop URL:', dropUrl)

if (!ready) throw new Error('Deploy did not become ready in time')

const url = `https://${subdomain}.netlify.app`
const claim = `https://app.netlify.com/drop/${subdomain}#drop_token=${token}`
console.log('\nLIVE URL: ' + url)
console.log('CLAIM (to make it permanent & public): ' + claim)
console.log('SITE ID: ' + siteId)
