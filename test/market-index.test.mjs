import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import test from 'node:test'

const root = path.join(import.meta.dirname, '..')

test('market index lists installable Git versions with local icon', () => {
  const file = path.join(root, 'market', 'index.json')
  const index = JSON.parse(fs.readFileSync(file, 'utf8'))
  assert.equal(index.format, 1)
  assert.equal(index.plugins.length, 1)
  const plugin = index.plugins[0]
  assert.equal(plugin.name, 'dsh-plugin-github-push')
  assert.equal(plugin.icon, 'icon.svg')
  assert.ok(fs.existsSync(path.join(root, 'market', plugin.icon)))
  assert.ok(plugin.versions.length >= 1)
  for (const version of plugin.versions) {
    assert.match(version.version, /^\d+\.\d+\.\d+$/)
    assert.ok(Number.isSafeInteger(version.publishTimestamp) && version.publishTimestamp > 0)
    assert.equal(version.source.type, 'git')
    assert.match(version.source.url, /^https:\/\/github\.com\/YuanYuan-JC\/dsh-plugin-github-push$/)
    assert.match(version.source.commit, /^[0-9a-f]{40}$/)
  }
})
