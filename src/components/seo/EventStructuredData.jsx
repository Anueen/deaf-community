import { siteConfig } from '../../data/siteConfig'

import {
  getSafeUrl,
  getSafeImage,
} from '../../utils/eventUtils'

export default function EventStructuredData({ event }) {
  const baseUrl = siteConfig.url?.trim().replace(/\/+$/, '')

  if (
    !baseUrl ||
    !event ||
    event.status !== 'published' ||
    event.verificationStatus !== 'verified'
  ) {
    return null
  }

  const pageUrl = `${baseUrl}/events/${event.slug}`

  const sourceUrl = getSafeUrl(event.sourceUrl)

  const registrationUrl = getSafeUrl(
    event.registrationUrl
  )

  const image = event.showImage
    ? getSafeImage(event.image)
    : ''

  const imageUrl = image.startsWith('/')
    ? `${baseUrl}${image}`
    : image

  const attendanceModes = {
    online: 'OnlineEventAttendanceMode',
    'in-person': 'OfflineEventAttendanceMode',
    hybrid: 'MixedEventAttendanceMode',
  }

  const locations = []

  if (event.format !== 'online') {
    locations.push({
      '@type': 'Place',
      name: event.venue,
      address: {
        '@type': 'PostalAddress',
        addressLocality: event.city,
        addressCountry: event.country,
      },
    })
  }

  if (event.format !== 'in-person' && sourceUrl) {
    locations.push({
      '@type': 'VirtualLocation',
      url: sourceUrl,
    })
  }

  const data = {
    '@context': 'https://schema.org',
    '@type': 'Event',

    '@id': `${pageUrl}#event`,

    name: event.title,
    description: event.excerpt,

    url: pageUrl,

    startDate: event.startAt,
    endDate: event.endAt,

    eventAttendanceMode:
      `https://schema.org/${attendanceModes[event.format]}`,

    eventStatus:
      'https://schema.org/EventScheduled',

    organizer: {
      '@type': 'Organization',
      name: event.organizer,
    },
  }

  if (locations.length > 0) {
    data.location = locations.length === 1
      ? locations[0]
      : locations
  }

  if (imageUrl) {
    data.image = [imageUrl]
  }

  if (sourceUrl) {
    data.sameAs = sourceUrl
  }

  if (event.priceType === 'free') {
    data.isAccessibleForFree = true
  }

  if (event.priceType === 'paid') {
    data.isAccessibleForFree = false
  }

  if (
    event.priceType === 'free' &&
    registrationUrl
  ) {
    data.offers = {
      '@type': 'Offer',
      url: registrationUrl,
      price: 0,
    }
  }

  const json = JSON.stringify(data)
    .replace(/</g, '\\u003c')

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: json }}
    />
  )
}
