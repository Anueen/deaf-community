import {
  getCommunityLinks,
} from './communityService'

import {
  communityPlatforms,
  validateCommunityUrl,
} from '../config/communityConfig'

export async function prepareCommunityExport() {

  const settings = await getCommunityLinks()

  const links = {}

  for (const platform of communityPlatforms) {

    const item = settings[platform.id]

    links[platform.id] = item.enabled
      ? validateCommunityUrl(platform.id, item.url)
      : ''
  }

  return {
    schemaVersion: 1,
    exportedAt: new Date().toISOString(),
    count: Object.values(links).filter(Boolean).length,
    links,
  }
}

export function downloadCommunityExport(snapshot) {

  if (
    snapshot?.schemaVersion !== 1 ||
    !snapshot.links ||
    typeof snapshot.links !== 'object'
  ) {
    throw new Error('Invalid community export.')
  }

  const blob = new Blob(
    [JSON.stringify(snapshot, null, 2)],
    { type: 'application/json' }
  )

  const url = URL.createObjectURL(blob)

  const link = document.createElement('a')

  link.href = url
  link.download = 'community-links-export.json'

  document.body.appendChild(link)

  link.click()
  link.remove()

  setTimeout(() => {
    URL.revokeObjectURL(url)
  }, 1000)
}
