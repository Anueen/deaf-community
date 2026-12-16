import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'

const importer = path.resolve(
  'scripts/import-community.mjs'
)

const root = fs.mkdtempSync(
  path.join(os.tmpdir(), 'community-import-test-')
)

const input = path.join(root, 'export.json')
const output = path.join(root, 'src/data/communityLinks.js')

fs.mkdirSync(path.dirname(output), {
  recursive: true,
})

const original = 'export const communityLinks = {}\n'

const fixture = {
  schemaVersion: 1,
  exportedAt: new Date().toISOString(),
  count: 1,
  links: {
    discord: 'https://discord.gg/test123',
    telegram: '',
    whatsapp: '',
    instagram: '',
    youtube: '',
    facebook: '',
  },
}

let passed = 0
let failed = 0

function test(name, modify, shouldPass = false, args = []) {

  try {

    const data = structuredClone(fixture)

    modify(data)

    fs.writeFileSync(input, JSON.stringify(data))
    fs.writeFileSync(output, original)

    const result = spawnSync(
      process.execPath,
      [importer, input, ...args],
      {
        cwd: root,
        encoding: 'utf8',
      }
    )

    if (result.error) throw result.error

    if (shouldPass) {

      assert.equal(result.status, 0, result.stderr)

      const content = fs.readFileSync(output, 'utf8')

      assert.ok(
        content.includes('AUTO-GENERATED')
      )

      assert.ok(
        content.includes('export const communityLinks')
      )

      assert.ok(
        !content.includes('private@example.com')
      )

    } else {

      assert.equal(result.status, 1)

      assert.ok(
        result.stderr.includes('IMPORT FAILED')
      )

      assert.equal(
        fs.readFileSync(output, 'utf8'),
        original,
        'Rejected import modified existing data.'
      )

    }

    passed++
    console.log(`PASS: ${name}`)

  } catch (error) {

    failed++
    console.error(`FAIL: ${name}`)
    console.error(error.message)

  }
}

try {

  test('Valid Discord export', () => {}, true)

  test('Valid Telegram link', s => {
    s.links.telegram = 'https://t.me/testcommunity'
    s.count = 2
  }, true)

  test('Valid WhatsApp group', s => {
    s.links.whatsapp = 'https://chat.whatsapp.com/test123'
    s.count = 2
  }, true)

  test('Valid Instagram link', s => {
    s.links.instagram = 'https://www.instagram.com/test/'
    s.count = 2
  }, true)

  test('Valid YouTube link', s => {
    s.links.youtube = 'https://www.youtube.com/@test'
    s.count = 2
  }, true)

  test('Valid Facebook link', s => {
    s.links.facebook = 'https://www.facebook.com/test'
    s.count = 2
  }, true)

  test('Invalid schema version', s => {
    s.schemaVersion = 99
  })

  test('Invalid export timestamp', s => {
    s.exportedAt = 'invalid'
  })

  test('Incorrect export count', s => {
    s.count = 99
  })

  test('Invalid links object', s => {
    s.links = null
  })

  test('Missing platform', s => {
    delete s.links.discord
  })

  test('Unknown platform', s => {
    s.links.unknown = 'https://example.com'
  })

  test('Invalid URL type', s => {
    s.links.discord = 123
  })

  test('HTTP URL blocked', s => {
    s.links.discord = 'http://discord.gg/test'
  })

  test('JavaScript URL blocked', s => {
    s.links.discord = 'javascript:alert(1)'
  })

  test('Fake domain blocked', s => {
    s.links.discord = 'https://discord.gg.fake.com/test'
  })

  test('Wrong platform domain blocked', s => {
    s.links.discord = 'https://example.com/test'
  })

  test('URL credentials blocked', s => {
    s.links.discord = 'https://user:pass@discord.gg/test'
  })

  test('Nonstandard port blocked', s => {
    s.links.discord = 'https://discord.gg:8080/test'
  })

  test('Discord channel URL blocked', s => {
    s.links.discord = 'https://discord.com/channels/123'
  })

  test('Discord homepage blocked', s => {
    s.links.discord = 'https://discord.com/'
  })

  test('Private WhatsApp phone link blocked', s => {
    s.links.whatsapp = 'https://wa.me/123456789'
    s.count = 2
  })

  test('Oversized URL blocked', s => {
    s.links.discord = 'https://discord.gg/' + 'a'.repeat(2048)
  })

  test('Empty export blocked', s => {
    s.links.discord = ''
    s.count = 0
  })

  test('Intentional empty export allowed', s => {
    s.links.discord = ''
    s.count = 0
  }, true, ['--allow-empty'])

  test('Private metadata excluded', s => {
    s.adminEmail = 'private@example.com'
  }, true)

} finally {

  fs.rmSync(root, {
    recursive: true,
    force: true,
  })

}

console.log('\nCOMMUNITY IMPORT TEST SUMMARY')
console.log('-----------------------------')
console.log(`Passed: ${passed}`)
console.log(`Failed: ${failed}`)
console.log(`Total: ${passed + failed}`)

if (failed > 0) {
  process.exitCode = 1
}
