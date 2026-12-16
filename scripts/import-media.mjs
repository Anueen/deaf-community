import fs from 'node:fs/promises'
import path from 'node:path'
import { spawnSync } from 'node:child_process'
import sharp from 'sharp'

const settings = {
  blog: {
    width: 1600,
    quality: 82,
  },
  events: {
    width: 1600,
    quality: 85,
  },
  team: {
    width: 800,
    quality: 85,
  },
  general: {
    width: 1600,
    quality: 82,
  },
}

const supportedFormats = [
  '.jpg',
  '.jpeg',
  '.png',
  '.webp',
  '.avif',
]

function formatSize(bytes) {

  if (bytes < 1024 * 1024) {
    return `${(bytes / 1024).toFixed(1)} KB`
  }

  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`

}

function generateFilename(value) {

  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 100)

}

async function main() {

  const [sourceArg, category, customName] =
    process.argv.slice(2)

  if (!sourceArg || !category) {

    throw new Error(
      'Usage: npm run media:import -- "image-path" category [name]'
    )

  }

  if (!Object.hasOwn(settings, category)) {

    throw new Error(
      'Category must be blog, events, team or general.'
    )

  }

  const source = path.resolve(sourceArg)

  const extension =
    path.extname(source).toLowerCase()

  if (!supportedFormats.includes(extension)) {

    throw new Error('Unsupported image format.')

  }

  const original = await fs.stat(source)

  if (!original.isFile()) {

    throw new Error('Source must be an image file.')

  }

  if (original.size > 30 * 1024 * 1024) {

    throw new Error('Image must be smaller than 30 MB.')

  }

  const filename = generateFilename(
    customName || path.basename(source, extension)
  )

  if (!filename) {

    throw new Error('Invalid image filename.')

  }

  const directory = path.resolve(
    'public',
    'images',
    category
  )

  await fs.mkdir(directory, {
    recursive: true,
  })

  const destination = path.join(
    directory,
    `${filename}.webp`
  )

  if (
    source.toLowerCase() ===
    destination.toLowerCase()
  ) {

    throw new Error(
      'Source and destination cannot be the same.'
    )

  }

  const processor = sharp(source, {
    limitInputPixels: 50000000,
  })

  const metadata = await processor.metadata()

  if (!metadata.width || !metadata.height) {

    throw new Error('Invalid image dimensions.')

  }

  if ((metadata.pages || 1) > 1) {

    throw new Error(
      'Animated images are not supported by this importer.'
    )

  }

  const config = settings[category]

  console.log('\nOptimizing image...')
  console.log(`Source: ${source}`)
  console.log(`Category: ${category}`)

  const optimizedBuffer = await processor
    .rotate()
    .resize({
      width: config.width,
      withoutEnlargement: true,
    })
    .webp({
      quality: config.quality,
      effort: 5,
    })
    .toBuffer()

  // Never overwrite an existing image.

  try {

    await fs.writeFile(
      destination,
      optimizedBuffer,
      { flag: 'wx' }
    )

  } catch (error) {

    if (error.code === 'EEXIST') {

      throw new Error(
        'Image already exists. Choose a different filename.'
      )

    }

    throw error

  }

  const optimized = await fs.stat(destination)

  const outputMetadata =
    await sharp(destination).metadata()

  const savings =
    (1 - optimized.size / original.size) * 100

  console.log('\nIMAGE IMPORTED SUCCESSFULLY')

  console.table({
    category,
    originalSize: formatSize(original.size),
    optimizedSize: formatSize(optimized.size),
    originalDimensions:
      `${metadata.width} x ${metadata.height}`,
    optimizedDimensions:
      `${outputMetadata.width} x ${outputMetadata.height}`,
    format: 'WebP',
    sizeChange:
      savings >= 0
        ? `${savings.toFixed(1)}% smaller`
        : `${Math.abs(savings).toFixed(1)}% larger`,
  })

  console.log(
    `\nPublic path: /images/${category}/${filename}.webp`
  )

  console.log('Original image preserved.')

  console.log('\nUpdating Media Library...')

  const scan = spawnSync(
    process.execPath,
    ['scripts/generate-media.mjs'],
    {
      stdio: 'inherit',
    }
  )

  if (scan.error || scan.status !== 0) {

    throw new Error(
      'Image imported, but media scan failed. Run npm run media:scan.'
    )

  }

  console.log('\nSUCCESS: Media Library updated.')

}

main().catch(error => {

  console.error(`\nIMPORT FAILED: ${error.message}`)

  process.exitCode = 1

})
