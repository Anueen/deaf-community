import { languages } from '../data/languages'

export function getFeaturedLanguages(limit = 4) {
  const featured = languages.filter(
    language => language.featured === true
  )

  const remaining = languages.filter(
    language => language.featured !== true
  )

  return [...featured, ...remaining].slice(0, limit)
}
