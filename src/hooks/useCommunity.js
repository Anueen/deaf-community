import { useContext } from 'react'
import { CommunityContext } from '../context/communityContext'
import { communityPlatforms } from '../admin/config/communityConfig'

export function useCommunity() {

  const context = useContext(CommunityContext)

  if (!context) {
    throw new Error(
      'useCommunity must be used inside CommunityProvider.'
    )
  }

  const { links, loading, error } = context

  const platforms = communityPlatforms
    .filter(platform => links[platform.id])
    .map(platform => ({
      ...platform,
      url: links[platform.id],
    }))

  return {
    links,
    loading,
    error,
    platforms,
    primary: platforms.find(platform => platform.primary) || null,
    secondary: platforms.filter(platform => !platform.primary),
    getLink: platformId => links[platformId] || '',
  }
}
