import sharp from 'sharp'
import { readdir } from 'node:fs/promises'
import path from 'node:path'

async function optimizeImages(directory) {
  const files = await readdir(directory, {
    withFileTypes: true,
  })

  for (const file of files) {
    const input = path.join(directory, file.name)

    if (file.isDirectory()) {
      await optimizeImages(input)
      continue
    }

    if (!/\.(png|jpe?g)$/i.test(file.name)) continue

    const output = input.replace(/\.(png|jpe?g)$/i, '.webp')

    try {
      const result = await sharp(input)
        .rotate()
        .resize({
          width: 1600,
          withoutEnlargement: true,
        })
        .webp({ quality: 82, effort: 6 })
        .toFile(output)

      console.log(
        `Converted: ${output} - ${(result.size / 1024).toFixed(2)} KB`
      )
    } catch (error) {
      console.error(`Failed: ${input}`, error.message)
      process.exitCode = 1
    }
  }
}

await optimizeImages('public/images')
