import { getEvents } from './eventService'

import {
  getSafeUrl,
  getSafeImage,
} from '../../utils/eventUtils'

import {
  getEventDescription,
} from '../../utils/eventContent'

function toISO(value) {
  const date = value?.toDate
    ? value.toDate()
    : new Date(value)

  if (!Number.isFinite(date.getTime())) {
    throw new Error('Invalid event date')
  }

  return date.toISOString()
}

function text(value) {
  return typeof value === 'string'
    ? value.trim()
    : ''
}

const allowedAccessibility = [
  'interpreters',
  'captions',
  'deafLed',
  'wheelchair',
  'visualAlerts',
  'accessibleMaterials',
]

function preparePublicEvent(event) {
  const slug = text(event.slug)
  const title = text(event.title)
  const organizer = text(event.organizer)
  const sourceUrl = getSafeUrl(event.sourceUrl)

  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
    throw new Error(`Invalid event slug: ${slug}`)
  }

  if (!title || !organizer || !sourceUrl) {
    throw new Error(`Incomplete event: ${slug}`)
  }

  const startAt = toISO(event.startAt)
  const endAt = toISO(event.endAt)

  if (Date.parse(endAt) <= Date.parse(startAt)) {
    throw new Error(`Invalid schedule: ${slug}`)
  }

  const timezone = text(event.timezone)

  try {
    new Intl.DateTimeFormat('en-GB', {
      timeZone: timezone,
    }).format(new Date(startAt))
  } catch {
    throw new Error(`Invalid timezone: ${slug}`)
  }

  const format = text(event.format)

  if (!['online', 'in-person', 'hybrid'].includes(format)) {
    throw new Error(`Invalid format: ${slug}`)
  }

  const excerpt = text(event.excerpt)

  if (!excerpt || !getEventDescription(event.content)) {
    throw new Error(`Missing description: ${slug}`)
  }

  const country = text(event.country)
  const city = text(event.city)
  const venue = text(event.venue)
  const onlinePlatform = text(event.onlinePlatform)

  if (
    format !== 'online' &&
    (!country || country === 'Global' || !city || !venue)
  ) {
    throw new Error(`Missing physical location: ${slug}`)
  }

  if (format !== 'in-person' && !onlinePlatform) {
    throw new Error(`Missing online platform: ${slug}`)
  }

  const image = event.showImage
    ? getSafeImage(event.image)
    : ''

  const imageAlt = text(event.imageAlt)

  if (image && !imageAlt) {
    throw new Error(`Missing image alt text: ${slug}`)
  }

  const accessibility = Array.isArray(event.accessibility)
    ? [...new Set(event.accessibility)].filter(
        item => allowedAccessibility.includes(item)
      )
    : []

  return {
    title,
    slug,
    excerpt,

    // Public page renders this content as React text.
    content: text(event.content),

    category: text(event.category),
    organizer,
    format,

    country,
    city,
    venue,
    onlinePlatform,

    startAt,
    endAt,
    timezone,

    signLanguage: text(event.signLanguage),

    accessibility,
    accessibilityNotes: text(event.accessibilityNotes),

    registrationUrl: getSafeUrl(event.registrationUrl),
    registrationDeadline: text(event.registrationDeadline),

    priceType: text(event.priceType),
    priceDetails: text(event.priceDetails),

    image,
    imageAlt,
    showImage: Boolean(event.showImage && image),

    featured: event.featured === true,

    seoTitle: text(event.seoTitle),
    seoDescription: text(event.seoDescription),

    ownership: text(event.ownership),
    sourceUrl,

    verificationStatus: 'verified',
    status: 'published',
  }
}

export async function prepareEventsExport() {
  const allEvents = await getEvents()

  const publishedEvents = allEvents.filter(event =>
    event.status === 'published' &&
    event.verificationStatus === 'verified'
  )

  const events = publishedEvents.map(preparePublicEvent)

  const slugs = events.map(event => event.slug)

  if (new Set(slugs).size !== slugs.length) {
    throw new Error('Duplicate event slugs detected')
  }

  events.sort(
    (a, b) => Date.parse(a.startAt) - Date.parse(b.startAt)
  )

  return {
    schemaVersion: 1,
    exportedAt: new Date().toISOString(),
    count: events.length,
    events,
  }
}

export function downloadEventsExport(data) {
  const json = JSON.stringify(data, null, 2)

  const blob = new Blob([json], {
    type: 'application/json',
  })

  const url = URL.createObjectURL(blob)

  const link = document.createElement('a')

  link.href = url
  link.download = 'deaf-community-events.json'

  document.body.appendChild(link)
  link.click()
  link.remove()

  setTimeout(() => URL.revokeObjectURL(url), 1000)
}
