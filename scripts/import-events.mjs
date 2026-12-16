import {
  readFileSync,
  writeFileSync,
  renameSync,
  existsSync,
} from 'node:fs'

import { resolve } from 'node:path'

import {
  getSafeUrl,
  getSafeImage,
} from '../src/utils/eventUtils.js'

import {
  getEventDescription,
} from '../src/utils/eventContent.js'

const inputPath = resolve(
  process.argv[2] ||
  'cms-imports/deaf-community-events.json'
)

const outputPath = resolve('src/data/events.js')

const allowEmpty = process.argv.includes('--allow-empty')

function fail(message) {
  throw new Error(message)
}

const textFields = {
  title: 150,
  slug: 160,
  excerpt: 500,
  content: 100000,
  category: 80,
  organizer: 150,
  format: 20,
  country: 100,
  city: 100,
  venue: 500,
  onlinePlatform: 100,
  startAt: 40,
  endAt: 40,
  timezone: 100,
  signLanguage: 100,
  accessibilityNotes: 1000,
  registrationUrl: 2048,
  registrationDeadline: 10,
  priceType: 30,
  priceDetails: 200,
  image: 2048,
  imageAlt: 250,
  seoTitle: 70,
  seoDescription: 160,
  ownership: 20,
  sourceUrl: 2048,
  verificationStatus: 20,
  status: 20,
}

const accessibilityOptions = [
  'interpreters',
  'captions',
  'deafLed',
  'wheelchair',
  'visualAlerts',
  'accessibleMaterials',
]

function validateEvent(event, index) {
  const label = `Event ${index + 1}`

  if (
    !event ||
    typeof event !== 'object' ||
    Array.isArray(event)
  ) {
    fail(`${label}: Invalid event object`)
  }

  const result = {}

  for (const [field, limit] of Object.entries(textFields)) {
    const value = event[field]

    if (typeof value !== 'string' || value.length > limit) {
      fail(`${label}: Invalid ${field}`)
    }

    result[field] = value.trim()
  }

  const slug = result.slug

  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
    fail(`${label}: Invalid slug`)
  }

  if (
    result.status !== 'published' ||
    result.verificationStatus !== 'verified'
  ) {
    fail(`${slug}: Event must be published and verified`)
  }

  if (
    !result.title ||
    !result.organizer ||
    !result.category ||
    !result.excerpt ||
    !getEventDescription(result.content)
  ) {
    fail(`${slug}: Required content missing`)
  }

  if (!getSafeUrl(result.sourceUrl)) {
    fail(`${slug}: Invalid official source URL`)
  }

  if (
    result.registrationUrl &&
    !getSafeUrl(result.registrationUrl)
  ) {
    fail(`${slug}: Invalid registration URL`)
  }

  const start = Date.parse(result.startAt)
  const end = Date.parse(result.endAt)

  if (
    !Number.isFinite(start) ||
    !Number.isFinite(end) ||
    end <= start
  ) {
    fail(`${slug}: Invalid event schedule`)
  }

  result.startAt = new Date(start).toISOString()
  result.endAt = new Date(end).toISOString()

  if (!result.timezone) {
    fail(`${slug}: Timezone missing`)
  }

  try {
    new Intl.DateTimeFormat('en-GB', {
      timeZone: result.timezone,
    }).format(new Date(start))
  } catch {
    fail(`${slug}: Invalid timezone`)
  }

  if (
    !['online', 'in-person', 'hybrid']
      .includes(result.format)
  ) {
    fail(`${slug}: Invalid event format`)
  }

  if (
    result.format !== 'online' &&
    (
      !result.country ||
      result.country === 'Global' ||
      !result.city ||
      !result.venue
    )
  ) {
    fail(`${slug}: Physical location missing`)
  }

  if (
    result.format !== 'in-person' &&
    !result.onlinePlatform
  ) {
    fail(`${slug}: Online platform missing`)
  }

  if (
    !['free', 'paid', 'not-specified']
      .includes(result.priceType)
  ) {
    fail(`${slug}: Invalid price type`)
  }

  if (
    !['external', 'community']
      .includes(result.ownership)
  ) {
    fail(`${slug}: Invalid ownership`)
  }

  if (result.registrationDeadline) {
    const deadline = result.registrationDeadline
    const date = new Date(`${deadline}T00:00:00Z`)

    if (
      !/^\d{4}-\d{2}-\d{2}$/.test(deadline) ||
      !Number.isFinite(date.getTime()) ||
      date.toISOString().slice(0, 10) !== deadline
    ) {
      fail(`${slug}: Invalid registration deadline`)
    }
  }

  if (
    !Array.isArray(event.accessibility) ||
    event.accessibility.length > 6 ||
    new Set(event.accessibility).size !==
      event.accessibility.length ||
    !event.accessibility.every(
      item => accessibilityOptions.includes(item)
    )
  ) {
    fail(`${slug}: Invalid accessibility information`)
  }

  result.accessibility = event.accessibility

  for (const field of ['showImage', 'featured']) {
    if (typeof event[field] !== 'boolean') {
      fail(`${slug}: Invalid ${field}`)
    }

    result[field] = event[field]
  }

  if (result.image && !getSafeImage(result.image)) {
    fail(`${slug}: Invalid image URL`)
  }

  if (
    result.showImage &&
    (!result.image || !result.imageAlt)
  ) {
    fail(`${slug}: Image or alt text missing`)
  }

  if (
    result.showImage &&
    result.image.startsWith('/images/') &&
    !existsSync(resolve(`public${result.image}`))
  ) {
    fail(`${slug}: Local image file not found`)
  }

  if (!result.showImage) {
    result.image = ''
    result.imageAlt = ''
  }

  // Only approved public fields are returned.
  return result
}

try {
  console.log('\n--- CMS EVENTS IMPORT ---\n')

  if (!existsSync(inputPath)) {
    fail(`Export file not found: ${inputPath}`)
  }

  const raw = readFileSync(inputPath, 'utf8')
    .replace(/^\uFEFF/, '')

  const data = JSON.parse(raw)

  if (
    !data ||
    data.schemaVersion !== 1 ||
    !Array.isArray(data.events)
  ) {
    fail('Unsupported export format')
  }

  if (data.count !== data.events.length) {
    fail('Export count does not match event data')
  }

  if (
    !data.exportedAt ||
    !Number.isFinite(Date.parse(data.exportedAt))
  ) {
    fail('Invalid export timestamp')
  }

  if (data.events.length === 0 && !allowEmpty) {
    fail(
      'Empty export blocked. Use --allow-empty only if intentional.'
    )
  }

  const events = data.events.map(validateEvent)

  const slugs = events.map(event => event.slug)

  if (new Set(slugs).size !== slugs.length) {
    fail('Duplicate event slugs detected')
  }

  events.sort(
    (a, b) => Date.parse(a.startAt) - Date.parse(b.startAt)
  )

  const json = JSON.stringify(events, null, 2)

  const output =
    '// Generated by scripts/import-events.mjs\n' +
    '// Do not edit manually.\n\n' +
    `export const events = ${json}\n`

  const temporaryPath = `${outputPath}.tmp`

  writeFileSync(temporaryPath, output, 'utf8')
  renameSync(temporaryPath, outputPath)

  console.log('PASS: Export format validated')
  console.log('PASS: Published events validated')
  console.log('PASS: Unique event slugs')
  console.log('PASS: Public fields filtered')
  console.log('PASS: Event data generated')

  console.log(`\nImported events: ${events.length}`)
  console.log(`Output: ${outputPath}`)

  console.log('\nCMS IMPORT SUCCESSFUL\n')

} catch (error) {
  console.error(`\nIMPORT FAILED: ${error.message}`)
  process.exitCode = 1
}
