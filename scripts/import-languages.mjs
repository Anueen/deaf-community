import fs from 'node:fs/promises'
import path from 'node:path'

import { languages as existingLanguages } from '../src/data/languages.js'

const args = process.argv.slice(2)

const inputPath = path.resolve(
  args.find(arg => !arg.startsWith('--'))
    || 'cms-imports/languages-export.json'
)

const allowRemoval = args.includes('--allow-removal')

const languagesPath = path.resolve(
  'src/data/languages.js'
)

const detailsPath = path.resolve(
  'src/data/languageDetails.js'
)

const regions = [
  'Asia',
  'Europe',
  'North America',
  'South America',
  'Africa',
  'Oceania',
  'Multiple Regions',
]

const colors = [
  'bg-violet-100 text-violet-700',
  'bg-orange-100 text-orange-700',
  'bg-blue-100 text-blue-700',
  'bg-pink-100 text-pink-700',
  'bg-green-100 text-green-700',
  'bg-amber-100 text-amber-700',
  'bg-teal-100 text-teal-700',
  'bg-rose-100 text-rose-700',
]

function fail(message) {
  throw new Error(message)
}

function validateText(
  value,
  field,
  maxLength,
  required = false
) {
  if (typeof value !== 'string') {
    fail(`${field} must be a string`)
  }

  const text = value.trim()

  if (required && !text) {
    fail(`${field} is required`)
  }

  if (text.length > maxLength) {
    fail(`${field} exceeds ${maxLength} characters`)
  }

  return text
}

function validateUrl(value) {
  const text = validateText(
    value,
    'sourceUrl',
    2048,
    true
  )

  let url

  try {
    url = new URL(text)
  } catch {
    fail('Invalid reference URL')
  }

  if (
    url.protocol !== 'https:' ||
    url.username ||
    url.password
  ) {
    fail('Reference URL must use HTTPS without credentials')
  }

  return text
}

function validateLanguage(item) {

  if (!item || typeof item !== 'object' || Array.isArray(item)) {
    fail('Invalid language record')
  }

  const data = {
    name: validateText(item.name, 'name', 150, true),
    code: validateText(item.code, 'code', 20, true),
    slug: validateText(item.slug, 'slug', 160, true),

    country: validateText(item.country, 'country', 100, true),
    region: validateText(item.region, 'region', 50, true),
    flag: validateText(item.flag, 'flag', 2, true),
    color: validateText(item.color, 'color', 100, true),

    description: validateText(
      item.description, 'description', 500, true
    ),

    introduction: validateText(
      item.introduction, 'introduction', 10000, true
    ),

    culture: validateText(
      item.culture, 'culture', 10000, true
    ),

    sourceUrl: validateUrl(item.sourceUrl),

    seoTitle: validateText(
      item.seoTitle, 'seoTitle', 70
    ),

    seoDescription: validateText(
      item.seoDescription, 'seoDescription', 160
    ),

    featured: item.featured,

    status: item.status,
  }

  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(data.slug)) {
    fail('Invalid language slug')
  }

  if (!regions.includes(data.region)) {
    fail('Invalid region')
  }

  if (!colors.includes(data.color)) {
    fail('Invalid card color')
  }

  if (!/^[a-z]{2}$/.test(data.flag)) {
    fail('Invalid country flag code')
  }

  if (typeof data.featured !== 'boolean') {
    fail('Featured must be a boolean')
  }

  if (data.status !== 'published') {
    fail('Only published languages can be imported')
  }

  return data
}

async function main() {

  console.log('\nSIGN LANGUAGE CMS IMPORT')
  console.log('========================')
  console.log(`Source: ${inputPath}\n`)

  const raw = await fs.readFile(inputPath, 'utf8')

  const snapshot = JSON.parse(
    raw.replace(/^\uFEFF/, '')
  )

  if (snapshot.schemaVersion !== 1) {
    fail('Unsupported export schema version')
  }

  if (!Array.isArray(snapshot.languages)) {
    fail('Languages array is missing')
  }

  if (
    !Number.isInteger(snapshot.count) ||
    snapshot.count !== snapshot.languages.length
  ) {
    fail('Export count does not match language records')
  }

  if (
    typeof snapshot.exportedAt !== 'string' ||
    !Number.isFinite(Date.parse(snapshot.exportedAt))
  ) {
    fail('Invalid export timestamp')
  }

  if (snapshot.languages.length === 0) {
    fail('Empty import blocked to protect public languages')
  }

  const validated = []
  const slugs = new Set()
  const codes = new Set()

  for (const item of snapshot.languages) {

    let language

    try {
      language = validateLanguage(item)
    } catch (error) {
      fail(`${item?.slug || 'Unknown language'}: ${error.message}`)
    }

    if (slugs.has(language.slug)) {
      fail(`Duplicate slug: ${language.slug}`)
    }

    const normalizedCode = language.code.toLowerCase()

    if (codes.has(normalizedCode)) {
      fail(`Duplicate language code: ${language.code}`)
    }

    slugs.add(language.slug)
    codes.add(normalizedCode)

    validated.push(language)
  }

  const removed = existingLanguages.filter(
    language => !slugs.has(language.slug)
  )

  if (removed.length && !allowRemoval) {

    console.error('\nMissing existing public languages:')

    removed.forEach(language => {
      console.error(`- ${language.name}`)
    })

    fail(
      'Import blocked. Publish all existing languages or explicitly use --allow-removal.'
    )
  }

  // Preserve existing numeric IDs.

  const existingIds = new Map(
    existingLanguages.map(language => [
      language.slug,
      language.id,
    ])
  )

  let nextId = Math.max(
    0,
    ...existingLanguages.map(
      language => Number(language.id) || 0
    )
  ) + 1

  const publicLanguages = validated.map(language => ({
    id: existingIds.get(language.slug) ?? nextId++,

    code: language.code,
    slug: language.slug,
    name: language.name,
    country: language.country,
    region: language.region,
    flag: language.flag,
    color: language.color,
    description: language.description,
    featured: language.featured,
    seoTitle: language.seoTitle,
    seoDescription: language.seoDescription,
    sourceUrl: language.sourceUrl,
  }))

  publicLanguages.sort((a, b) => a.id - b.id)

  const publicDetails = Object.fromEntries(
    validated.map(language => [
      language.slug,
      {
        introduction: language.introduction,
        culture: language.culture,
      },
    ])
  )

  const publicRegions = [
    'All',
    ...regions.filter(region =>
      publicLanguages.some(
        language => language.region === region
      )
    ),
  ]

  const header =
    '// Generated by scripts/import-languages.mjs\n' +
    '// Edit language content through the admin CMS.\n\n'

  const languagesContent =
    header +
    'export const languages = ' +
    JSON.stringify(publicLanguages, null, 2) +
    '\n\nexport const regions = ' +
    JSON.stringify(publicRegions, null, 2) +
    '\n'

  const detailsContent =
    header +
    'export const languageDetails = ' +
    JSON.stringify(publicDetails, null, 2) +
    '\n'

  // Read originals before making any changes.

  const originalLanguages = await fs.readFile(languagesPath)
  const originalDetails = await fs.readFile(detailsPath)

  const backupDir = path.resolve(
    'cms-imports/backups',
    new Date().toISOString().replace(/[:.]/g, '-')
  )

  await fs.mkdir(backupDir, { recursive: true })

  await fs.writeFile(
    path.join(backupDir, 'languages.js'),
    originalLanguages
  )

  await fs.writeFile(
    path.join(backupDir, 'languageDetails.js'),
    originalDetails
  )

  const languagesTemp = `${languagesPath}.tmp`
  const detailsTemp = `${detailsPath}.tmp`

  try {

    await fs.writeFile(
      languagesTemp,
      languagesContent,
      'utf8'
    )

    await fs.writeFile(
      detailsTemp,
      detailsContent,
      'utf8'
    )

    await fs.rename(languagesTemp, languagesPath)
    await fs.rename(detailsTemp, detailsPath)

  } catch (error) {

    await fs.writeFile(
      languagesPath,
      originalLanguages
    )

    await fs.writeFile(
      detailsPath,
      originalDetails
    )

    throw error

  } finally {

    await fs.rm(languagesTemp, { force: true })
    await fs.rm(detailsTemp, { force: true })

  }

  console.log('PASS: Export schema validation')
  console.log('PASS: Language field validation')
  console.log('PASS: Published status validation')
  console.log('PASS: Duplicate protection')
  console.log('PASS: Existing language removal check')
  console.log('PASS: Original files backed up')
  console.log('PASS: Public files generated')

  console.table(
    publicLanguages.map(language => ({
      ID: language.id,
      Code: language.code,
      Language: language.name,
      Country: language.country,
    }))
  )

  console.log(`Imported languages: ${publicLanguages.length}`)
  console.log(`Removed languages: ${removed.length}`)
  console.log(`Backup: ${backupDir}`)
  console.log('\nLANGUAGE IMPORT COMPLETED\n')
}

main().catch(error => {
  console.error('\nIMPORT FAILED:', error.message)
  process.exitCode = 1
})
