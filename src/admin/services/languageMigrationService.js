import { languages } from '../../data/languages'
import { languageDetails } from '../../data/languageDetails'
import { learningResources } from '../../data/learningResources'

import {
  getLanguages,
  createLanguage,
} from './languageService'

export async function importExistingLanguages() {
  const existing = await getLanguages()

  const existingSlugs = new Set(
    existing.map(language => language.slug)
  )

  const results = []

  for (const language of languages) {

    if (existingSlugs.has(language.slug)) {
      results.push({
        language: language.code,
        result: 'SKIPPED',
        message: 'Already exists',
      })

      continue
    }

    const details = languageDetails[language.slug] || {}

    const resources = learningResources[language.slug] || []

    const sourceUrl = resources.find(
      resource => resource.url?.startsWith('https://')
    )?.url || ''

    const data = {
      name: language.name,
      code: language.code,
      slug: language.slug,
      country: language.country,
      region: language.region,
      flag: language.flag,
      color: language.color,
      description: language.description,

      introduction: details.introduction || '',
      culture: details.culture || '',

      sourceUrl,

      seoTitle: '',
      seoDescription: '',

      featured: false,

      status: 'draft',
    }

    try {
      await createLanguage(data)

      existingSlugs.add(language.slug)

      results.push({
        language: language.code,
        result: 'IMPORTED',
        message: 'Draft created',
      })

    } catch (error) {

      results.push({
        language: language.code,
        result: 'FAILED',
        message: error.message,
      })

    }
  }

  return {
    total: results.length,

    imported: results.filter(
      item => item.result === 'IMPORTED'
    ).length,

    skipped: results.filter(
      item => item.result === 'SKIPPED'
    ).length,

    failed: results.filter(
      item => item.result === 'FAILED'
    ).length,

    results,
  }
}
