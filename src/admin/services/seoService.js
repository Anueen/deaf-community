import {
  doc,
  getDocFromServer,
  setDoc,
  serverTimestamp,
} from 'firebase/firestore'

import { db } from '../config/firebase'

import {
  defaultSeoSettings,
  seoLimits,
  seoLocales,
  validateSiteUrl,
  validateSeoImage,
} from '../config/seoConfig'

const seoRef = doc(db, 'settings', 'seo')

export function prepareSeoSettings(data) {

  if (
    !data ||
    typeof data !== 'object' ||
    Array.isArray(data)
  ) {

    throw new Error('Invalid SEO settings.')

  }

  const result = {}

  for (const [field, limit] of Object.entries(seoLimits)) {

    if (typeof data[field] !== 'string') {

      throw new Error(`${field} must be text.`)

    }

    const value = data[field].trim()

    if (value.length > limit) {

      throw new Error(
        `${field} must not exceed ${limit} characters.`
      )

    }

    result[field] = value

  }

  for (const field of ['name', 'title', 'description']) {

    if (!result[field]) {

      throw new Error(`${field} is required.`)

    }

  }

  result.url = validateSiteUrl(result.url)

  result.image = validateSeoImage(result.image)

  if (
    result.image.length > seoLimits.image ||
    result.url.length > seoLimits.url
  ) {

    throw new Error('Normalized URL is too long.')

  }

  if (
    !seoLocales.some(
      locale => locale.value === data.locale
    )
  ) {

    throw new Error('Invalid SEO locale.')

  }

  result.locale = data.locale

  if (typeof data.indexingEnabled !== 'boolean') {

    throw new Error('Indexing must be enabled or disabled.')

  }

  result.indexingEnabled = data.indexingEnabled

  if (result.indexingEnabled && !result.url) {

    throw new Error(
      'Configure your website domain before enabling indexing.'
    )

  }

  if (
    result.indexingEnabled &&
    result.image &&
    !result.imageAlt
  ) {

    throw new Error(
      'Provide alternative text for your social sharing image.'
    )

  }

  return result

}

export async function getSeoSettings() {

  const snapshot = await getDocFromServer(seoRef)

  if (!snapshot.exists()) {

    return { ...defaultSeoSettings }

  }

  return prepareSeoSettings(snapshot.data())

}

export async function saveSeoSettings(data) {

  const settings = prepareSeoSettings(data)

  await setDoc(seoRef, {
    ...settings,
    updatedAt: serverTimestamp(),
  })

  return settings

}
