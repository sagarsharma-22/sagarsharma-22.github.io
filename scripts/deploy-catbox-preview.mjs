/**
 * Builds a single self-contained HTML from dist/ and publishes it as a
 * publicly viewable (password-free) preview via anonymous catbox.moe upload.
 * Good for instant sharing; Netlify / GitHub Pages is recommended for a permanent domain.
 */
import { readdir, readFile, writeFile } from 'node:fs/promises'
import { join, relative, sep } from 'node:path'
import { execFileSync } from 'node:child_process'

const dist = join(process.cwd(), 'dist')
const out = join(process.cwd(), 'dist', 'sagar-preview.html')

async function collect(dir, list = []) {
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const full = join(dir, e.name)
    if (e.isDirectory()) await collect(full, list)
    else list.push({ full, path: '/' + relative(dist, full).split(sep).join('/') })
  }
  return list
}

const assets = await collect(dist)
const find = (suffix) => assets.find((a) => a.path.endsWith(suffix))
const html = await readFile(join(dist, 'index.html'), 'utf8')
const css = await readFile(find('.css').full, 'utf8')
const js = await readFile(find('.js').full, 'utf8')
const favicon = (await readFile(find('favicon.svg').full)).toString('base64')

const shim = `<script>if(location.pathname.endsWith('.html'))history.replaceState(null,'','/');</script>`

// Use function replacers so `$&`, `$'`, `` $` `` inside minified JS are not expanded.
let single = html
  .replace(/<link rel="icon" href="\/favicon\.svg" type="image\/svg\+xml" \/>/, () => `<link rel="icon" href="data:image/svg+xml;base64,${favicon}" type="image/svg+xml" />`)
  .replace(/<link rel="stylesheet"[^>]*href="\/assets\/[^"]+\.css"[^>]*>/, () => `<style>${css.replace(/<\/style/gi, '<\\/style')}</style>`)
  .replace(/<script type="module"[^>]*src="\/assets\/[^"]+\.js"[^>]*><\/script>/, () => `${shim}<script type="module">${js.replace(/<\/script/gi, '<\\/script')}</script>`)

const inlineScript = single.match(/<script type="module">([\s\S]*?)<\/script>/)?.[1]
if (!inlineScript || inlineScript.length < js.length * 0.9) {
  throw new Error('Inline JS bundle was not embedded intact')
}
const tmpCheck = join(process.cwd(), 'dist', '.bundle-check.mjs')
await writeFile(tmpCheck, inlineScript.replace(/<\\\/script/gi, '</script'), 'utf8')
execFileSync(process.execPath, ['--check', tmpCheck], { stdio: 'inherit' })

await writeFile(out, single, 'utf8')
console.log(`Single-file bundle: ${out} (${(Buffer.byteLength(single) / 1024).toFixed(0)} KB)`)

const upload = execFileSync('curl.exe', [
  '-s', '-F', 'reqtype=fileupload', '-F', `fileToUpload=@${out}`,
  'https://catbox.moe/user/api.php',
], { encoding: 'utf8' }).trim()

if (!upload.startsWith('http')) throw new Error('Upload failed: ' + upload)
console.log('PUBLIC PREVIEW URL: ' + upload)
