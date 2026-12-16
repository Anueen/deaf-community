import { team } from '../data/team.js'

export function getSafeTeamUrl(value) {

  if (!value || typeof value !== 'string') {
    return ''
  }

  try {

    const url = new URL(value)

    if (
      url.protocol !== 'https:' ||
      url.username ||
      url.password
    ) {
      return ''
    }

    return url.href

  } catch {

    return ''

  }
}

export function getSafeTeamImage(value) {

  if (typeof value !== 'string') {
    return ''
  }

  return /^\/images\/team\/[a-zA-Z0-9_-]+\.(webp|jpg|jpeg|png|avif)$/
    .test(value)
    ? value
    : ''
}

export function getPublicTeam() {

  return team
    .filter(member =>
      member &&
      typeof member.name === 'string' &&
      member.name.trim() !== '' &&
      member.name.trim().toLowerCase() !== 'member name' &&
      member.status !== 'draft' &&
      member.consent !== false
    )
    .sort((a, b) =>
      (a.displayOrder ?? 0) -
      (b.displayOrder ?? 0) ||
      a.name.localeCompare(b.name)
    )
}

export function getFeaturedTeam(limit = 3) {

  return getPublicTeam()
    .filter(member => member.featured === true)
    .slice(0, limit)
}
