import { readFileSync, readdirSync } from 'node:fs'
import { strict as assert } from 'node:assert'
import { join } from 'node:path'
import { stripTypeScriptTypes } from 'node:module'

// Run the actual Cadence v1 importer. Only trusted application sources are loaded as modules.
const root = process.argv[2] ?? '../cadence'
const url = source => 'data:text/javascript;base64,' + Buffer.from(source).toString('base64')
const source = name => stripTypeScriptTypes(readFileSync(join(root, 'src/lib', name + '.ts'), 'utf8'))
const { parsePack } = await import(url(source('lessons').replace("'./events'", "'" + url(source('events')) + "'")))
const files = readdirSync('packs')
assert(files.length > 0)
for (const file of files) {
  console.log('Checking', file)
  const data = readFileSync(join('packs', file))
  assert(data.length <= 65536, 'Maximum file size is 64 KiB')
  const pack = parsePack(data.toString('utf8'))
  assert.equal(file, pack.id + '.json', 'Use the pack ID as the filename')
}
