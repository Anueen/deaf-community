import fs from 'node:fs'
import path from 'node:path'

const args = process.argv.slice(2)

const allowEmpty = args.includes('--allow-empty')

const inputFile = path.resolve(
  args.find(arg => !arg.startsWith('--')) ||
  'cms-imports/team-export.json'
)

const outputFile = path.resolve('src/data/team.js')

const roles = [
  'Founder',
  'Co-Founder',
  'Community Manager',
  'Administrator',
  'Moderator',
  'Developer',
  'Designer',
  'Content Creator',
  'Sign Language Educator',
  'Volunteer',
  'Team Member',
]

const limits = {
  id: 128,
  name: 100,
  role: 80,
  country: 100,
  flag: 2,
  image: 500,
  description: 2000,
  signLanguage: 150,
  website: 2048,
  instagram: 2048,
  linkedin: 2048,
  youtube: 2048,
}

const socialFields = [
  'website',
  'instagram',
  'linkedin',
  'youtube',
]

const countries = new Intl.DisplayNames(
  ['en'],
  {
    type: 'region',
    fallback: 'none',
  }
)

function fail(message) {
  throw new Error(message)
}

function validateText(value, field, limit) {

  if (typeof value !== 'string') {
    fail(`${field} must be a string.`)
  }

  const text = value.trim()

  if (text.length > limit) {
    fail(`${field} exceeds ${limit} characters.`)
  }

  return text
}

function validateUrl(value, field) {

  if (!value) return ''

  let url

  try {
    url = new URL(value)
  } catch {
    fail(`${field} is not a valid URL.`)
  }

  if (
    url.protocol !== 'https:' ||
    url.username ||
    url.password ||
    /\s/.test(value)
  ) {
    fail(`${field} must be a safe HTTPS URL.`)
  }

  return value
}

function validateImage(value) {

  if (!value) return ''

  const valid =
    /^\/images\/team\/[a-zA-Z0-9_-]+\.(webp|jpg|jpeg|png|avif)$/
      .test(value)

  if (!valid) {
    fail(`Invalid profile image path: ${value}`)
  }

  const imageFile = path.resolve(
    'public',
    value.slice(1)
  )

  if (
    !fs.existsSync(imageFile) ||
    !fs.statSync(imageFile).isFile()
  ) {
    fail(`Profile image not found: ${value}`)
  }

  return value
}

function validateMember(member, index) {

  if (
    !member ||
    typeof member !== 'object' ||
    Array.isArray(member)
  ) {
    fail(`Member ${index + 1} is invalid.`)
  }

  // Reject explicitly private or unpublished records.

  if (
    Object.hasOwn(member, 'status') &&
    member.status !== 'published'
  ) {
    fail(`Member ${index + 1} is not published.`)
  }

  if (
    Object.hasOwn(member, 'consent') &&
    member.consent !== true
  ) {
    fail(`Member ${index + 1} has no consent.`)
  }

  // Only approved public fields are copied.

  const result = {}

  for (const [field, limit] of Object.entries(limits)) {

    result[field] = validateText(
      member[field],
      `Member ${index + 1}: ${field}`,
      limit
    )
  }

  if (!/^[a-zA-Z0-9_-]+$/.test(result.id)) {
    fail(`Member ${index + 1}: invalid ID.`)
  }

  if (
    !result.name ||
    result.name.toLowerCase() === 'member name'
  ) {
    fail(`Member ${index + 1}: real name required.`)
  }

  if (!roles.includes(result.role)) {
    fail(`${result.name}: invalid team role.`)
  }

  if (!result.description) {
    fail(`${result.name}: biography is required.`)
  }

  if (!/^[a-z]{2}$/.test(result.flag)) {
    fail(`${result.name}: invalid country flag.`)
  }

  const countryName = countries.of(
    result.flag.toUpperCase()
  )

  if (
    !countryName ||
    countryName === 'Unknown Region' ||
    countryName !== result.country
  ) {
    fail(`${result.name}: country and flag do not match.`)
  }

  result.image = validateImage(result.image)

  for (const field of socialFields) {

    result[field] = validateUrl(
      result[field],
      `${result.name}: ${field}`
    )
  }

  if (
    !Number.isInteger(member.displayOrder) ||
    member.displayOrder < 0 ||
    member.displayOrder > 9999
  ) {
    fail(`${result.name}: invalid display order.`)
  }

  if (typeof member.featured !== 'boolean') {
    fail(`${result.name}: featured must be a boolean.`)
  }

  result.displayOrder = member.displayOrder
  result.featured = member.featured

  return result
}

function validateSnapshot(snapshot) {

  if (
    !snapshot ||
    typeof snapshot !== 'object' ||
    Array.isArray(snapshot)
  ) {
    fail('Invalid JSON snapshot.')
  }

  if (snapshot.schemaVersion !== 1) {
    fail('Unsupported team export schema version.')
  }

  if (
    typeof snapshot.exportedAt !== 'string' ||
    !Number.isFinite(Date.parse(snapshot.exportedAt))
  ) {
    fail('Invalid export timestamp.')
  }

  if (!Array.isArray(snapshot.team)) {
    fail('Team must be an array.')
  }

  if (
    !Number.isInteger(snapshot.count) ||
    snapshot.count !== snapshot.team.length
  ) {
    fail('Export count does not match team length.')
  }

  if (
    snapshot.team.length === 0 &&
    !allowEmpty
  ) {
    fail(
      'Empty export blocked. Use --allow-empty only when you intend to remove all public profiles.'
    )
  }

  const team = snapshot.team.map(validateMember)

  const ids = new Set()

  for (const member of team) {

    if (ids.has(member.id)) {
      fail(`Duplicate member ID: ${member.id}`)
    }

    ids.add(member.id)
  }

  return team.sort((a, b) =>
    a.displayOrder - b.displayOrder ||
    a.name.localeCompare(b.name)
  )
}

function writeTeamFile(team) {

  const timestamp = new Date()
    .toISOString()
    .replace(/[:.]/g, '-')

  const backupDirectory = path.resolve(
    'cms-imports/backups',
    timestamp
  )

  fs.mkdirSync(backupDirectory, {
    recursive: true,
  })

  if (fs.existsSync(outputFile)) {

    fs.copyFileSync(
      outputFile,
      path.join(backupDirectory, 'team.js')
    )
  }

  const content = [
    '// AUTO-GENERATED FROM TEAM CMS EXPORT.',
    '// Do not edit manually.',
    '',
    `export const team = ${JSON.stringify(team, null, 2)}`,
    '',
  ].join('\n')

  const temporaryFile = `${outputFile}.${process.pid}.tmp`

  try {

    fs.writeFileSync(
      temporaryFile,
      content,
      'utf8'
    )

    fs.renameSync(
      temporaryFile,
      outputFile
    )

  } finally {

    if (fs.existsSync(temporaryFile)) {
      fs.unlinkSync(temporaryFile)
    }
  }

  console.log(`Backup directory: ${backupDirectory}`)
}

try {

  console.log('\nDeaf Community - Team CMS Import')
  console.log('--------------------------------')

  if (!fs.existsSync(inputFile)) {
    fail(`Export file not found: ${inputFile}`)
  }

  const raw = fs.readFileSync(inputFile, 'utf8')
    .replace(/^\uFEFF/, '')

  const snapshot = JSON.parse(raw)

  const team = validateSnapshot(snapshot)

  writeTeamFile(team)

  console.log(`Imported members: ${team.length}`)
  console.log(`Output: ${outputFile}`)
  console.log('SUCCESS: Team data generated.')
  console.log('No build or deployment performed.\n')

} catch (error) {

  console.error(`\nIMPORT FAILED: ${error.message}`)
  console.error('Import stopped.\n')

  process.exitCode = 1
}
