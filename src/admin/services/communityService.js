import {
  doc,
  getDocFromServer,
  writeBatch,
  serverTimestamp,
} from 'firebase/firestore'

import { db } from '../config/firebase'

import {
  communityPlatforms,
  emptyCommunityLinks,
  validateCommunityUrl,
} from '../config/communityConfig'

const communityRef = doc(
  db,
  'settings',
  'communityLinks'
)

export function prepareCommunityLinks(data) {

  if (
    !data ||
    typeof data !== 'object' ||
    Array.isArray(data)
  ) {
    throw new Error('Invalid community links data.')
  }

  const result = {}

  for (const platform of communityPlatforms) {

    const item = data[platform.id] ??
      emptyCommunityLinks[platform.id]

    if (
      !item ||
      typeof item !== 'object' ||
      Array.isArray(item)
    ) {
      throw new Error(
        `${platform.name}: invalid configuration.`
      )
    }

    if (typeof item.enabled !== 'boolean') {
      throw new Error(
        `${platform.name}: invalid enabled status.`
      )
    }

    const url = validateCommunityUrl(
      platform.id,
      item.url ?? ''
    )

    if (item.enabled && !url) {
      throw new Error(
        `${platform.name}: enter a URL before enabling.`
      )
    }

    result[platform.id] = {
      url,
      enabled: item.enabled,
    }
  }

  return result
}

export async function getCommunityLinks() {

  const snapshot = await getDocFromServer(
    communityRef
  )

  if (!snapshot.exists()) {
    return structuredClone(emptyCommunityLinks)
  }

  return prepareCommunityLinks(
    snapshot.data()
  )
}

export async function saveCommunityLinks(data) {

  const links = prepareCommunityLinks(data)

  const publicLinks = Object.fromEntries(
    communityPlatforms.map(platform => [
      platform.id,
      links[platform.id].enabled
        ? links[platform.id].url
        : '',
    ])
  )

  const publicRef = doc(
    db,
    'publicContent',
    'communityLinks'
  )

  const batch = writeBatch(db)

  batch.set(communityRef, {
    ...links,
    updatedAt: serverTimestamp(),
  })

  batch.set(publicRef, {
    ...publicLinks,
    updatedAt: serverTimestamp(),
  })

  await batch.commit()

  return links
}