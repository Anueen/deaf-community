import { siteConfig } from '../../data/siteConfig.js'

export const seoLocales = [
  { value: 'en_US', label: 'English (United States)' },
  { value: 'en_GB', label: 'English (United Kingdom)' },
  { value: 'en_IN', label: 'English (India)' },
  { value: 'en_AU', label: 'English (Australia)' },
]

export const seoLimits = {
  name: 80,
  title: 70,
  description: 160,
  url: 2048,
  image: 2048,
  imageAlt: 250,
}

export const defaultSeoSettings = {
  name: siteConfig.name,
  title: siteConfig.title,
  description: siteConfig.description,
  url: siteConfig.url || '',
  image: siteConfig.image || '',
  imageAlt: siteConfig.imageAlt || "",
  locale: siteConfig.locale || 'en_US',
  indexingEnabled: siteConfig.indexingEnabled === true,
}

export function validateSiteUrl(value) {

  if (!value) return ''

  let url

  try {

    url = new URL(value)

  } catch {

    throw new Error('Enter a valid website URL.')

  }

  if (
    url.protocol !== 'https:' ||
    url.username ||
    url.password ||
    url.port ||
    url.pathname !== '/' ||
    url.search ||
    url.hash
  ) {

    throw new Error(
      'Use an HTTPS website origin without paths or query parameters.'
    )

  }

  return url.origin

}

export function validateSeoImage(value) {

  if (!value) return ''

  if (
    /^\/images\/[a-zA-Z0-9/_\-.]+$/.test(value)
    && !value.includes('..')
  ) {

    return value

  }

  try {

    const url = new URL(value)

    if (
      url.protocol === 'https:' &&
      !url.username &&
      !url.password
    ) {

      return url.href

    }

  } catch {
    // Invalid image URL.
  }

  throw new Error(
    'Use a local image path or valid HTTPS image URL.'
  )

}
