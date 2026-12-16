import fs from 'node:fs/promises'
import path from 'node:path'
import os from 'node:os'
import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'

sharp.cache(false)

const projectRoot = fileURLToPath(
  new URL('../', import.meta.url)
)

const temp = await fs.mkdtemp(
  path.join(os.tmpdir(), 'deaf-media-test-')
)

let passed = 0
let failed = 0

async function test(name, callback) {

  try {

    await callback()

    passed++

    console.log(`PASS: ${name}`)

  } catch (error) {

    failed++

    console.error(`FAIL: ${name}`)
    console.error(error.message)

  }

}

function run(script, args = []) {

  return spawnSync(
    process.execPath,
    [path.join(projectRoot, 'scripts', script), ...args],
    {
      cwd: temp,
      encoding: 'utf8',
      timeout: 60000,
    }
  )

}

function importImage(...args) {

  return run('import-media.mjs', args)

}

function expectSuccess(result) {

  assert.equal(
    result.status,
    0,
    result.stderr || result.stdout
  )

}

function expectFailure(result, message) {

  assert.equal(result.status, 1)

  assert.ok(
    result.stderr.includes(message),
    result.stderr
  )

}


async function removeTestFile(file) {

  for (let attempt = 0; attempt < 10; attempt++) {

    try {

      await fs.unlink(file)

      return

    } catch (error) {

      if (error.code === 'ENOENT') return

      if (
        !['EBUSY', 'EPERM', 'EACCES'].includes(error.code)
        || attempt === 9
      ) {
        throw error
      }

      await new Promise(resolve =>
        setTimeout(resolve, 500)
      )

    }

  }

}

async function exists(relativePath) {

  try {

    await fs.access(path.join(temp, relativePath))

    return true

  } catch {

    return false

  }

}

async function readManifest() {

  const content = await fs.readFile(
    path.join(temp, 'src/data/mediaManifest.js'),
    'utf8'
  )

  const moduleUrl =
    'data:text/javascript;base64,' +
    Buffer.from(content).toString('base64')

  const module = await import(moduleUrl)

  return module.mediaManifest

}

try {

  console.log('\nDeaf Community - Media Tests')
  console.log('----------------------------\n')

  await fs.mkdir(
    path.join(temp, 'public/images'),
    { recursive: true }
  )

  await fs.mkdir(
    path.join(temp, 'src/data'),
    { recursive: true }
  )

  // The importer invokes the scanner using a relative path.

  await fs.mkdir(
    path.join(temp, 'scripts'),
    { recursive: true }
  )

  await fs.writeFile(
    path.join(temp, 'scripts/generate-media.mjs'),
    `import ${JSON.stringify(
      new URL('./generate-media.mjs', import.meta.url).href
    )}`
  )

  const source = path.join(temp, 'original.jpg')

  await sharp({
    create: {
      width: 2000,
      height: 1200,
      channels: 3,
      background: '#7c3aed',
    },
  })
    .jpeg()
    .toFile(source)

  const originalBuffer = await fs.readFile(source)

  await test('Empty media scanner', async () => {

    expectSuccess(run('generate-media.mjs'))

    const manifest = await readManifest()

    assert.equal(manifest.count, 0)

  })

  await test('Blog image import', async () => {

    expectSuccess(
      importImage(source, 'blog', 'blog-test')
    )

    assert.ok(
      await exists('public/images/blog/blog-test.webp')
    )

  })

  await test('Event image import', async () => {

    expectSuccess(
      importImage(source, 'events', 'event-test')
    )

    assert.ok(
      await exists('public/images/events/event-test.webp')
    )

  })

  await test('Team image import', async () => {

    expectSuccess(
      importImage(source, 'team', 'team-test')
    )

    assert.ok(
      await exists('public/images/team/team-test.webp')
    )

  })

  await test('General image import', async () => {

    expectSuccess(
      importImage(source, 'general', 'general-test')
    )

    assert.ok(
      await exists('public/images/general/general-test.webp')
    )

  })

  await test('Blog maximum width', async () => {

    const metadata = await sharp(
      path.join(temp, 'public/images/blog/blog-test.webp')
    ).metadata()

    assert.equal(metadata.width, 1600)
    assert.equal(metadata.height, 960)

  })

  await test('Team maximum width', async () => {

    const metadata = await sharp(
      path.join(temp, 'public/images/team/team-test.webp')
    ).metadata()

    assert.equal(metadata.width, 800)
    assert.equal(metadata.height, 480)

  })

  await test('Valid WebP conversion', async () => {

    const metadata = await sharp(
      path.join(temp, 'public/images/blog/blog-test.webp')
    ).metadata()

    assert.equal(metadata.format, 'webp')

  })

  await test('Original image unchanged', async () => {

    const currentBuffer = await fs.readFile(source)

    assert.deepEqual(currentBuffer, originalBuffer)

  })

  await test('Manifest automatically updated', async () => {

    const manifest = await readManifest()

    assert.equal(manifest.count, 4)
    assert.equal(manifest.images.length, 4)

  })

  await test('Manifest schema version', async () => {

    const manifest = await readManifest()

    assert.equal(manifest.schemaVersion, 1)

  })

  await test('Correct category assignment', async () => {

    const manifest = await readManifest()

    const categories = manifest.images
      .map(image => image.category)
      .sort()

    assert.deepEqual(categories, [
      'blog',
      'events',
      'general',
      'team',
    ])

  })

  await test('Valid image dimensions', async () => {

    const manifest = await readManifest()

    assert.ok(
      manifest.images.every(
        image => image.width > 0 && image.height > 0
      )
    )

  })

  await test('Valid public image paths', async () => {

    const manifest = await readManifest()

    assert.ok(
      manifest.images.every(
        image => image.url.startsWith('/images/')
      )
    )

  })

  await test('Accurate total storage', async () => {

    const manifest = await readManifest()

    let total = 0

    for (const image of manifest.images) {

      const file = await fs.stat(
        path.join(temp, 'public', image.url.slice(1))
      )

      assert.equal(image.size, file.size)

      total += file.size

    }

    assert.equal(manifest.totalSize, total)

  })

  await test('Unique media IDs', async () => {

    const manifest = await readManifest()

    const ids = manifest.images.map(image => image.id)

    assert.equal(new Set(ids).size, ids.length)

  })

  await test('Reject invalid category', async () => {

    expectFailure(
      importImage(source, 'invalid', 'test'),
      'Category must be'
    )

  })

  await test('Reject missing source file', async () => {

    expectFailure(
      importImage(
        path.join(temp, 'missing.jpg'),
        'blog',
        'missing'
      ),
      'ENOENT'
    )

  })

  await test('Reject unsupported extension', async () => {

    const file = path.join(temp, 'invalid.txt')

    await fs.writeFile(file, 'Not an image')

    expectFailure(
      importImage(file, 'blog', 'invalid'),
      'Unsupported image format'
    )

  })

  await test('Reject corrupt image', async () => {

    const file = path.join(temp, 'corrupt.jpg')

    await fs.writeFile(file, 'Invalid image data')

    const result = importImage(file, 'blog', 'corrupt')

    assert.equal(result.status, 1)

    assert.equal(
      await exists('public/images/blog/corrupt.webp'),
      false
    )

  })

  await test('Reject duplicate image overwrite', async () => {

    const file = path.join(
      temp,
      'public/images/blog/blog-test.webp'
    )

    const before = await fs.readFile(file)

    expectFailure(
      importImage(source, 'blog', 'blog-test'),
      'Image already exists'
    )

    const after = await fs.readFile(file)

    assert.deepEqual(before, after)

  })

  await test('Reject invalid filename', async () => {

    expectFailure(
      importImage(source, 'blog', '!!!'),
      'Invalid image filename'
    )

  })

  await test('Safe filename normalization', async () => {

    expectSuccess(
      importImage(source, 'general', 'My New Photo!')
    )

    assert.ok(
      await exists(
        'public/images/general/my-new-photo.webp'
      )
    )

  })

  await test('Small images are not enlarged', async () => {

    const small = path.join(temp, 'small.png')

    await sharp({
      create: {
        width: 200,
        height: 100,
        channels: 3,
        background: '#ffffff',
      },
    })
      .png()
      .toFile(small)

    expectSuccess(
      importImage(small, 'blog', 'small-test')
    )

    const metadata = await sharp(
      path.join(
        temp,
        'public/images/blog/small-test.webp'
      )
    ).metadata()

    assert.equal(metadata.width, 200)
    assert.equal(metadata.height, 100)

  })

  await test('Scanner detects deleted images', async () => {

    await removeTestFile(
      path.join(
        temp,
        'public/images/blog/small-test.webp'
      )
    )

    expectSuccess(run('generate-media.mjs'))

    const manifest = await readManifest()

    assert.equal(manifest.count, 5)

    assert.ok(
      !manifest.images.some(
        image => image.name === 'small-test.webp'
      )
    )

  })

  await test('Scanner ignores unsupported files', async () => {

    await fs.writeFile(
      path.join(temp, 'public/images/readme.txt'),
      'Test file'
    )

    expectSuccess(run('generate-media.mjs'))

    const manifest = await readManifest()

    assert.equal(manifest.count, 5)

  })

} finally {

  await fs.rm(temp, {
    recursive: true,
    force: true, maxRetries: 10, retryDelay: 500,
  })

}

console.log('\nTEST SUMMARY')
console.log('------------')
console.log(`Passed: ${passed}`)
console.log(`Failed: ${failed}`)
console.log(`Total: ${passed + failed}`)

if (failed > 0) {

  process.exitCode = 1

} else {

  console.log('\nSUCCESS: All media tests passed.')

}

