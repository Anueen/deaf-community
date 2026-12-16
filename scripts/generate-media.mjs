import fs from 'node:fs'
import path from 'node:path'
import sharp from 'sharp'

import {
  mediaFormats,
  getMediaCategory,
} from '../src/admin/config/mediaConfig.js'

const imagesDirectory = path.resolve('public/images')

const outputFile = path.resolve(
  'src/data/mediaManifest.js'
)

const warnings = []

function scanDirectory(directory) {

  const files = []

  const entries = fs.readdirSync(directory, {
    withFileTypes: true,
  })

  for (const entry of entries) {

    if (entry.name.startsWith('.')) {
      continue
    }

    const fullPath = path.join(
      directory,
      entry.name
    )

    if (entry.isSymbolicLink()) {
      continue
    }

    if (entry.isDirectory()) {

      files.push(
        ...scanDirectory(fullPath)
      )

    } else if (entry.isFile()) {

      const extension = path.extname(
        entry.name
      ).slice(1).toLowerCase()

      if (mediaFormats.includes(extension)) {
        files.push(fullPath)
      }
    }
  }

  return files
}

async function getImageInformation(file) {

  const relativePath = path.relative(
    imagesDirectory,
    file
  ).split(path.sep).join('/')

  if (
    !/^[a-zA-Z0-9/_.-]+$/.test(relativePath) ||
    relativePath.includes('..')
  ) {

    warnings.push(
      `Unsupported filename: ${relativePath}`
    )

    return null
  }

  const url = `/images/${relativePath}`

  try {

    const metadata = await sharp(file).metadata()

    const stats = fs.statSync(file)

    if (!metadata.width || !metadata.height) {
      throw new Error('Missing image dimensions.')
    }

    const rotated = [5, 6, 7, 8].includes(
      metadata.orientation
    )

    const width = rotated
      ? metadata.height
      : metadata.width

    const height = rotated
      ? metadata.width
      : metadata.height

    return {
      id: relativePath,
      name: path.basename(file),
      url,
      category: getMediaCategory(url),
      format: path.extname(file)
        .slice(1)
        .toLowerCase(),
      width,
      height,
      size: stats.size,
      animated: (metadata.pages || 1) > 1,
      updatedAt: stats.mtime.toISOString(),
    }

  } catch (error) {

    warnings.push(
      `${relativePath}: ${error.message}`
    )

    return null
  }
}

async function generateManifest() {

  console.log('\nDeaf Community - Media Scanner')
  console.log('------------------------------')

  if (!fs.existsSync(imagesDirectory)) {
    throw new Error('public/images directory not found.')
  }

  const files = scanDirectory(imagesDirectory)

  const media = []

  for (const file of files) {

    const image = await getImageInformation(file)

    if (image) {

      media.push(image)

      console.log(
        `FOUND: ${image.url} (${image.width}x${image.height})`
      )

    }
  }

  media.sort((a, b) =>
    a.category.localeCompare(b.category) ||
    a.name.localeCompare(b.name) ||
    a.url.localeCompare(b.url)
  )

  const totalSize = media.reduce(
    (total, image) => total + image.size,
    0
  )

  const manifest = {
    schemaVersion: 1,
    generatedAt: new Date().toISOString(),
    count: media.length,
    totalSize,
    images: media,
  }

  const content = [
    '// AUTO-GENERATED MEDIA MANIFEST.',
    '// Run npm run media:scan to regenerate.',
    '',
    `export const mediaManifest = ${JSON.stringify(manifest, null, 2)}`,
    '',
  ].join('\n')

  fs.mkdirSync(path.dirname(outputFile), {
    recursive: true,
  })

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

  console.log('\nMEDIA SCAN SUMMARY')
  console.log('------------------')
  console.log(`Images scanned: ${files.length}`)
  console.log(`Valid images: ${media.length}`)
  console.log(`WebP images: ${
    media.filter(image => image.format === 'webp').length
  }`)
  console.log(`Total size: ${
    (totalSize / 1024 / 1024).toFixed(2)
  } MB`)
  console.log(`Warnings: ${warnings.length}`)

  for (const warning of warnings) {
    console.warn(`WARNING: ${warning}`)
  }

  console.log(`Output: ${outputFile}`)
  console.log('SUCCESS: Media manifest generated.\n')
}

generateManifest().catch(error => {

  console.error(
    `MEDIA SCAN FAILED: ${error.message}`
  )

  process.exitCode = 1
})
