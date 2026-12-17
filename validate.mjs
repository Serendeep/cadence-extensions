import { existsSync, readFileSync, readdirSync, mkdtempSync, writeFileSync, rmSync } from 'node:fs'
import { strict as assert } from 'node:assert'
import { join, resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import { stripTypeScriptTypes } from 'node:module'

// Load only trusted Cadence source as modules. Lesson packs are always JSON data.
const root = resolve(process.argv[2] ?? '../cadence')
const dir = mkdtempSync(join(root, '.pack-check-'))
try {
  for (const name of ['events', 'lessons', 'packMoves', 'themes', 'extensions']) {
    const source = readFileSync(join(root, 'src/lib', name + '.ts'), 'utf8')
    writeFileSync(join(dir, name + '.mjs'), stripTypeScriptTypes(source).replaceAll("'./packMoves'", "'./packMoves.mjs'").replaceAll(/from '\.\/(events|lessons|themes)'/g, "from './$1.mjs'"))
  }
  const { validatePack } = await import(pathToFileURL(join(dir, 'packMoves.mjs')))
  const { validateExtension } = await import(pathToFileURL(join(dir, 'extensions.mjs')))
  const library = JSON.parse(readFileSync('library.json', 'utf8'))
  for (const { pack } of library.entries) await validateExtension(JSON.stringify(pack))
  if (existsSync('extras')) for (const file of readdirSync('extras')) {
    if (!file.endsWith('.json')) continue
    const item = await validateExtension(readFileSync(join('extras', file), 'utf8'))
    assert.equal(file, item.id + '.json', 'Use the extension ID as the filename')
  }
  const ids = new Set()
  for (const [folder, version] of [['packs', 1], ['interactive', 2]]) {
    if (!existsSync(folder)) continue
    const files = readdirSync(folder)
    for (const file of files) {
      console.log('Checking', file)
      const pack = await validatePack(readFileSync(join(folder, file), 'utf8'))
      assert.equal(pack.version, version)
      assert.equal(file, pack.id + '.json', 'Use the pack ID as the filename')
      assert(!ids.has(pack.id), 'Duplicate pack ID')
      ids.add(pack.id)
    }
  }
} finally {
  rmSync(dir, { recursive: true, force: true })
}
