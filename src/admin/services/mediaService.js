import {
  mediaManifest,
} from '../../data/mediaManifest.js'

export function getMediaImages() {

  return mediaManifest.images.map(
    image => ({ ...image })
  )
}

export function getMediaImage(url) {

  const image = mediaManifest.images.find(
    item => item.url === url
  )

  return image ? { ...image } : null
}

export function getMediaStats() {

  const images = getMediaImages()

  return {
    total: images.length,

    totalSize: images.reduce(
      (total, image) => total + image.size,
      0
    ),

    webp: images.filter(
      image => image.format === 'webp'
    ).length,

    blog: images.filter(
      image => image.category === 'blog'
    ).length,

    events: images.filter(
      image => image.category === 'events'
    ).length,

    team: images.filter(
      image => image.category === 'team'
    ).length,

    general: images.filter(
      image => image.category === 'general'
    ).length,

    generatedAt: mediaManifest.generatedAt,
  }
}

export function filterMediaImages({
  search = '',
  category = 'all',
  format = 'all',
  sort = 'newest',
} = {}) {

  const query = search.trim().toLowerCase()

  const images = getMediaImages().filter(image => {

    const matchesSearch =
      !query ||
      image.name.toLowerCase().includes(query) ||
      image.url.toLowerCase().includes(query)

    const matchesCategory =
      category === 'all' ||
      image.category === category

    const matchesFormat =
      format === 'all' ||
      image.format === format

    return (
      matchesSearch &&
      matchesCategory &&
      matchesFormat
    )
  })

  return images.sort((a, b) => {

    switch (sort) {

      case 'name':
        return a.name.localeCompare(b.name)

      case 'largest':
        return b.size - a.size

      case 'smallest':
        return a.size - b.size

      case 'oldest':
        return Date.parse(a.updatedAt) -
          Date.parse(b.updatedAt)

      default:
        return Date.parse(b.updatedAt) -
          Date.parse(a.updatedAt)
    }
  })
}
