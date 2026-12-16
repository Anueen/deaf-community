import fs from 'node:fs'
import path from 'node:path'

import {
  communityPlatforms,
  validateCommunityUrl,
} from '../src/admin/config/communityConfig.js'

const args = process.argv.slice(2)

const allowEmpty = args.includes('--allow-empty')

const inputFile = path.resolve(
  args.find(arg => !arg.startsWith('--')) ||
  'cms-imports/community-links-export.json'
)

const outputFile = path.resolve(
  'src/data/communityLinks.js'
)

function fail(message) {
  throw new Error(message)
}

function validateSnapshot(snapshot) {

  if (
    !snapshot ||
    typeof snapshot !== 'object' ||
    Array.isArray(snapshot)
  ) {
    fail('Invalid community export.')
  }

  if (snapshot.schemaVersion !== 1) {
    fail('Unsupported schema version.')
  }

  if (
    typeof snapshot.exportedAt !== 'string' ||
    !Number.isFinite(Date.parse(snapshot.exportedAt))
  ) {
    fail('Invalid export timestamp.')
  }

  if (
    !snapshot.links ||
    typeof snapshot.links !== 'object' ||
    Array.isArray(snapshot.links)
  ) {
    fail('Invalid community links object.')
  }

  const allowedIds = communityPlatforms.map(
    platform => platform.id
  )

  const actualIds = Object.keys(snapshot.links)

  if (
    actualIds.length !== allowedIds.length ||
    actualIds.some(id => !allowedIds.includes(id))
  ) {
    fail('Missing or unknown community platforms.')
  }

  const links = {}

  for (const platform of communityPlatforms) {

    const value = snapshot.links[platform.id]

    if (typeof value !== 'string') {
      fail(`${platform.name}: URL must be a string.`)
    }

    links[platform.id] = validateCommunityUrl(
      platform.id,
      value
    )
  }

  const count = Object.values(links)
    .filter(Boolean).length

  if (
    !Number.isInteger(snapshot.count) ||
    snapshot.count !== count
  ) {
    fail('Export count does not match enabled links.')
  }

  if (count === 0 && !allowEmpty) {
    fail(
      'Empty export blocked. Use --allow-empty to intentionally disable all public links.'
    )
  }

  return links
}

function writeCommunityFile(links) {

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
      path.join(
        backupDirectory,
        'communityLinks.js'
      )
    )
  }

  const content = [
    '// AUTO-GENERATED FROM COMMUNITY CMS EXPORT.',
    '// Do not edit manually.',
    '',
    `export const communityLinks = ${JSON.stringify(links, null, 2)}`,
    '',
  ].join('\n')

  const temporaryFile =
    `${outputFile}.${process.pid}.tmp`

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

  console.log(`Backup: ${backupDirectory}`)
}

try {

  console.log('\nDeaf Community - Community Links Import')
  console.log('---------------------------------------')

  if (!fs.existsSync(inputFile)) {
    fail(`Export file not found: ${inputFile}`)
  }

  const raw = fs.readFileSync(inputFile, 'utf8')
    .replace(/^\uFEFF/, '')

  const snapshot = JSON.parse(raw)

  const links = validateSnapshot(snapshot)

  writeCommunityFile(links)

  console.log(
    `Enabled links: ${Object.values(links).filter(Boolean).length}`
  )

  console.log(`Output: ${outputFile}`)
  console.log('SUCCESS: Community links generated.')
  console.log('No build or deployment performed.\n')

} catch (error) {

  console.error(`\nIMPORT FAILED: ${error.message}`)
  console.error('Import stopped.\n')

  process.exitCode = 1
}
