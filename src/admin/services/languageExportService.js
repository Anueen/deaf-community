import { getLanguages } from './languageService'

export async function prepareLanguageExport() {
  const languages = await getLanguages()

  const published = languages
    .filter(language => language.status === 'published')
    .map(language => ({
      name: language.name,
      code: language.code,
      slug: language.slug,
      country: language.country,
      region: language.region,
      flag: language.flag,
      color: language.color,
      description: language.description,
      introduction: language.introduction,
      culture: language.culture,
      sourceUrl: language.sourceUrl,
      seoTitle: language.seoTitle,
      seoDescription: language.seoDescription,
      featured: language.featured === true,
      status: 'published',
    }))
    .sort((a, b) => a.name.localeCompare(b.name))

  return {
    schemaVersion: 1,
    exportedAt: new Date().toISOString(),
    count: published.length,
    languages: published,
  }
}

export function downloadLanguageExport(snapshot) {
  if (!snapshot?.languages?.length) {
    throw new Error(
      'No published languages available for export.'
    )
  }

  const blob = new Blob(
    [JSON.stringify(snapshot, null, 2)],
    { type: 'application/json' }
  )

  const url = URL.createObjectURL(blob)

  const link = document.createElement('a')

  link.href = url
  link.download = 'languages-export.json'

  document.body.appendChild(link)

  link.click()
  link.remove()

  setTimeout(() => URL.revokeObjectURL(url), 1000)
}
