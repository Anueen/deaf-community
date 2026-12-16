export const mediaCategories = [
  {
    id: 'all',
    name: 'All Images',
  },
  {
    id: 'blog',
    name: 'Blog',
  },
  {
    id: 'events',
    name: 'Events',
  },
  {
    id: 'team',
    name: 'Team',
  },
  {
    id: 'general',
    name: 'General',
  },
]

export const mediaFormats = [
  'webp',
  'jpg',
  'jpeg',
  'png',
  'avif',
  'gif',
]

export function formatFileSize(bytes) {

  if (!Number.isFinite(bytes) || bytes < 0) {
    return 'Unknown'
  }

  if (bytes < 1024) {
    return `${bytes} B`
  }

  if (bytes < 1024 * 1024) {
    return `${(bytes / 1024).toFixed(1)} KB`
  }

  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`
}

export function getMediaCategory(path) {

  if (path.startsWith('/images/blog/')) {
    return 'blog'
  }

  if (path.startsWith('/images/events/')) {
    return 'events'
  }

  if (path.startsWith('/images/team/')) {
    return 'team'
  }

  return 'general'
}
