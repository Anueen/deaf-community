import {
  mkdtempSync,
  mkdirSync,
  writeFileSync,
  readFileSync,
  rmSync,
} from 'node:fs'

import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'
import { spawnSync } from 'node:child_process'

const importer = resolve('scripts/import-events.mjs')

const directory = mkdtempSync(
  join(tmpdir(), 'deaf-event-test-')
)

mkdirSync(join(directory, 'src/data'), {
  recursive: true,
})

const outputPath = join(directory, 'src/data/events.js')
const inputPath = join(directory, 'events.json')

const original = 'export const events = []\n'

const fixture = {
  title: 'TEST ONLY - Event',
  slug: 'test-event',
  excerpt: 'Temporary automated test event.',
  content: '<p>Temporary test content.</p>',
  category: 'Community Meetup',
  organizer: 'Test Organizer',
  format: 'in-person',
  country: 'India',
  city: 'Chandigarh',
  venue: 'Test Venue',
  onlinePlatform: '',
  startAt: '2027-01-23T04:30:00.000Z',
  endAt: '2027-01-23T08:30:00.000Z',
  timezone: 'Asia/Kolkata',
  signLanguage: 'Indian Sign Language (ISL)',
  accessibility: ['interpreters'],
  accessibilityNotes: '',
  registrationUrl: 'https://example.com/register',
  registrationDeadline: '2027-01-22',
  priceType: 'free',
  priceDetails: '',
  image: '',
  imageAlt: '',
  showImage: false,
  featured: false,
  seoTitle: '',
  seoDescription: '',
  ownership: 'external',
  sourceUrl: 'https://example.com/event',
  verificationStatus: 'verified',
  status: 'published',
}

function snapshot(events) {
  return {
    schemaVersion: 1,
    exportedAt: new Date().toISOString(),
    count: events.length,
    events,
  }
}

const results = []

function test(name, data, expected, args = [], check) {
  writeFileSync(outputPath, original)

  writeFileSync(
    inputPath,
    JSON.stringify(data)
  )

  const run = spawnSync(
    process.execPath,
    [importer, inputPath, ...args],
    {
      cwd: directory,
      encoding: 'utf8',
    }
  )

  const output = readFileSync(outputPath, 'utf8')

  const passed = expected
    ? run.status === 0 && (!check || check(output))
    : run.status === 1 && output === original

  results.push({
    test: name,
    result: passed ? 'PASS' : 'FAIL',
  })

  console.log(`${passed ? 'PASS' : 'FAIL'}: ${name}`)

  if (!passed) {
    console.log(run.stderr || run.stdout || run.error)
  }
}

function invalid(name, changes) {
  test(
    name,
    snapshot([{ ...fixture, ...changes }]),
    false
  )
}

try {
  console.log('\n--- CMS IMPORT SECURITY TESTS ---\n')

  test(
    'Valid published event',
    snapshot([fixture]),
    true,
    [],
    output => output.includes('"test-event"')
  )

  invalid('Block draft event', {
    status: 'draft',
  })

  invalid('Block cancelled event', {
    status: 'cancelled',
  })

  invalid('Block unverified event', {
    verificationStatus: 'pending',
  })

  invalid('Block invalid slug', {
    slug: '../admin',
  })

  invalid('Block missing title', {
    title: '',
  })

  invalid('Block missing source URL', {
    sourceUrl: '',
  })

  invalid('Block JavaScript source URL', {
    sourceUrl: 'javascript:alert(1)',
  })

  invalid('Block insecure registration URL', {
    registrationUrl: 'http://example.com',
  })

  invalid('Block invalid event dates', {
    endAt: '2026-01-01T00:00:00Z',
  })

  invalid('Block invalid timezone', {
    timezone: 'Invalid/Timezone',
  })

  invalid('Block invalid event format', {
    format: 'invalid',
  })

  invalid('Block missing venue', {
    venue: '',
  })

  invalid('Block invalid price type', {
    priceType: 'invalid',
  })

  invalid('Block invalid accessibility', {
    accessibility: ['unknown'],
  })

  invalid('Block duplicate accessibility', {
    accessibility: ['captions', 'captions'],
  })

  invalid('Block oversized title', {
    title: 'A'.repeat(151),
  })

  invalid('Block invalid image URL', {
    image: 'javascript:alert(1)',
    showImage: true,
    imageAlt: 'Test image',
  })

  invalid('Block missing local image', {
    image: '/images/missing-test-image.webp',
    showImage: true,
    imageAlt: 'Test image',
  })

  invalid('Block missing image alt text', {
    image: 'https://example.com/image.webp',
    showImage: true,
    imageAlt: '',
  })

  invalid('Block invalid registration deadline', {
    registrationDeadline: '2027-02-31',
  })

  test(
    'Block duplicate event slugs',
    snapshot([fixture, fixture]),
    false
  )

  test(
    'Block invalid export version',
    { ...snapshot([fixture]), schemaVersion: 99 },
    false
  )

  test(
    'Block incorrect export count',
    { ...snapshot([fixture]), count: 99 },
    false
  )

  test(
    'Block accidental empty export',
    snapshot([]),
    false
  )

  test(
    'Allow intentional empty export',
    snapshot([]),
    true,
    ['--allow-empty']
  )

  test(
    'Exclude private unknown fields',
    snapshot([{
      ...fixture,
      privateAdminNote: 'PRIVATE_TEST_VALUE',
      adminEmail: 'PRIVATE_EMAIL_VALUE',
    }]),
    true,
    [],
    output =>
      !output.includes('PRIVATE_TEST_VALUE') &&
      !output.includes('PRIVATE_EMAIL_VALUE')
  )

  console.table(results)

  const passed = results.filter(
    item => item.result === 'PASS'
  ).length

  console.log(
    `\nRESULT: ${passed}/${results.length} passed`
  )

  if (passed !== results.length) {
    process.exitCode = 1
  }

} finally {
  rmSync(directory, {
    recursive: true,
    force: true,
  })
}
