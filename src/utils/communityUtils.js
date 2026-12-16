import { communityLinks } from '../data/communityLinks.js'

import {
  communityPlatforms,
  validateCommunityUrl,
} from '../admin/config/communityConfig.js'

export function getCommunityLink(platformId) {

  try {

    return validateCommunityUrl(
      platformId,
      communityLinks[platformId] || ''
    )

  } catch {

    return ''

  }
}

export function getActiveCommunityPlatforms() {

  return communityPlatforms.flatMap(platform => {

    const url = getCommunityLink(platform.id)

    if (!url) return []

    return [{
      ...platform,
      url,
    }]
  })
}

export function getPrimaryCommunity() {

  return getActiveCommunityPlatforms().find(
    platform => platform.primary
  ) || null
}

export function getSecondaryCommunities() {

  return getActiveCommunityPlatforms().filter(
    platform => !platform.primary
  )
}
