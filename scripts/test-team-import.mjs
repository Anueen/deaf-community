import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { pathToFileURL } from 'node:url'

const importer = path.resolve('scripts/import-team.mjs')

const root = fs.mkdtempSync(
  path.join(os.tmpdir(), 'deaf-team-test-')
)

const output = path.join(root, 'src/data/team.js')
const input = path.join(root, 'team-export.json')

fs.mkdirSync(path.dirname(output), {
  recursive: true,
})

fs.mkdirSync(
  path.join(root, 'public/images/team'),
  { recursive: true }
)

const original = 'export const team = []\n'

const member = {
  id: 'test-member-001',
  name: 'Temporary Test Member',
  role: 'Moderator',
  country: 'India',
  flag: 'in',
  image: '',
  description: 'Temporary automated testing profile.',
  signLanguage: 'ISL',
  website: 'https://example.com',
  instagram: '',
  linkedin: '',
  youtube: '',
  displayOrder: 10,
  featured: false,
}

const fixture = {
  schemaVersion: 1,
  exportedAt: new Date().toISOString(),
  count: 1,
  team: [member],
}

let passed = 0
let failed = 0

async function test(
  name,
  modify,
  shouldPass = false,
  args = [],
  verify
) {

  try {

    const snapshot = structuredClone(fixture)

    modify(snapshot)

    fs.writeFileSync(output, original)
    fs.writeFileSync(input, JSON.stringify(snapshot))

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

      assert.equal(
        result.status,
        0,
        result.stderr
      )

      const content = fs.readFileSync(output, 'utf8')

      assert.ok(
        content.includes('AUTO-GENERATED')
      )

      if (verify) {

        const module = await import(
          pathToFileURL(output).href +
          `?test=${passed + failed}`
        )

        verify(module.team)
      }

    } else {

      assert.equal(result.status, 1)

      assert.ok(
        result.stderr.includes('IMPORT FAILED')
      )

      assert.equal(
        fs.readFileSync(output, 'utf8'),
        original,
        'Rejected import changed existing data.'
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

  await test('Valid member import', () => {}, true)

  await test('Invalid schema version', s => {
    s.schemaVersion = 99
  })

  await test('Invalid export timestamp', s => {
    s.exportedAt = 'invalid'
  })

  await test('Incorrect export count', s => {
    s.count = 100
  })

  await test('Invalid team array', s => {
    s.team = null
  })

  await test('Duplicate member IDs', s => {
    s.team.push(structuredClone(s.team[0]))
    s.count = 2
  })

  await test('Invalid member ID', s => {
    s.team[0].id = '../invalid'
  })

  await test('Missing name', s => {
    s.team[0].name = ''
  })

  await test('Placeholder name', s => {
    s.team[0].name = 'Member Name'
  })

  await test('Oversized name', s => {
    s.team[0].name = 'A'.repeat(101)
  })

  await test('Invalid role', s => {
    s.team[0].role = 'Unknown Role'
  })

  await test('Invalid country flag', s => {
    s.team[0].flag = 'invalid'
  })

  await test('Country and flag mismatch', s => {
    s.team[0].country = 'Japan'
  })

  await test('Missing biography', s => {
    s.team[0].description = ''
  })

  await test('Oversized biography', s => {
    s.team[0].description = 'A'.repeat(2001)
  })

  await test('HTTP social link blocked', s => {
    s.team[0].website = 'http://example.com'
  })

  await test('JavaScript URL blocked', s => {
    s.team[0].website = 'javascript:alert(1)'
  })

  await test('URL credentials blocked', s => {
    s.team[0].website =
      'https://user:password@example.com'
  })

  await test('External profile image blocked', s => {
    s.team[0].image =
      'https://example.com/photo.jpg'
  })

  await test('Image path traversal blocked', s => {
    s.team[0].image =
      '/images/team/../photo.jpg'
  })

  await test('Missing profile image blocked', s => {
    s.team[0].image =
      '/images/team/missing.webp'
  })

  await test('Negative display order', s => {
    s.team[0].displayOrder = -1
  })

  await test('Decimal display order', s => {
    s.team[0].displayOrder = 1.5
  })

  await test('Invalid featured value', s => {
    s.team[0].featured = 'yes'
  })

  await test('Draft member blocked', s => {
    s.team[0].status = 'draft'
  })

  await test('Explicit missing consent blocked', s => {
    s.team[0].consent = false
  })

  await test('Empty export blocked', s => {
    s.team = []
    s.count = 0
  })

  await test(
    'Intentional empty export allowed',
    s => {
      s.team = []
      s.count = 0
    },
    true,
    ['--allow-empty'],
    team => assert.equal(team.length, 0)
  )

  await test(
    'Private fields excluded',
    s => {
      s.team[0].consent = true
      s.team[0].status = 'published'
      s.team[0].adminEmail = 'private@example.com'
      s.team[0].createdAt = 'private timestamp'
    },
    true,
    [],
    team => {
      assert.equal(team.length, 1)

      for (const field of [
        'consent',
        'status',
        'adminEmail',
        'createdAt',
      ]) {
        assert.equal(
          Object.hasOwn(team[0], field),
          false
        )
      }
    }
  )

  await test(
    'Display order sorting',
    s => {
      s.team.push({
        ...structuredClone(s.team[0]),
        id: 'test-member-002',
        displayOrder: 1,
      })

      s.count = 2
    },
    true,
    [],
    team => {
      assert.equal(
        team[0].id,
        'test-member-002'
      )
    }
  )

} finally {

  fs.rmSync(root, {
    recursive: true,
    force: true,
  })
}

console.log('\nTEAM IMPORT TEST SUMMARY')
console.log('------------------------')
console.log(`Passed: ${passed}`)
console.log(`Failed: ${failed}`)
console.log(`Total: ${passed + failed}`)

if (failed > 0) {
  process.exitCode = 1
}
