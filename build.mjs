import { readFileSync, writeFileSync, existsSync } from 'node:fs'
import { strict as assert } from 'node:assert'

const { entries, ...profile } = JSON.parse(readFileSync('collection.json', 'utf8'))
const library = { ...profile, entries: entries.map(({ file, ...metadata }) => {
  assert(/^(interactive|packs|extras)\/[a-z0-9-]+\.json$/.test(file))
  const pack = JSON.parse(readFileSync(file, 'utf8'))
  assert(file.endsWith('/' + pack.id + '.json'))
  assert(Object.keys(metadata).every(k => ['release', 'description', 'screenshot'].includes(k)))
  assert(typeof metadata.release === 'string' && metadata.release.length <= 24)
  assert(/^\d+\.\d+\.\d+$/.test(metadata.release))
  assert(metadata.description?.trim() && metadata.description.length <= 240)
  if (metadata.screenshot) assert(/^[a-zA-Z0-9_-]+\.(png|webp|jpg)$/.test(metadata.screenshot) && existsSync(metadata.screenshot))
  return { ...metadata, pack }
}) }
assert(library.version === 1 && library.name?.trim() && library.author?.trim())
assert(library.name.length <= 80 && library.author.length <= 60)
assert(Object.keys(profile).every(k => ['version', 'name', 'author', 'profile'].includes(k)))
if (library.profile !== undefined) {
  const url = new URL(library.profile)
  assert(library.profile.length <= 2048 && url.protocol === 'https:' && !url.search && !url.hash && !url.username && !url.password)
}
assert(entries.length > 0 && entries.length <= 32)
assert.equal(new Set(library.entries.map(e => e.pack.id)).size, entries.length)
const raw = JSON.stringify(library, null, 2) + '\n'
assert(Buffer.byteLength(raw) <= 65536)
if (process.argv.includes('--check')) assert.equal(readFileSync('library.json', 'utf8'), raw, 'Run node build.mjs')
else writeFileSync('library.json', raw)
