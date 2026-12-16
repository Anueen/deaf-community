export function getPublicEvents(events) {
  return events.filter(
    event =>
      event.status === 'published' &&
      event.verificationStatus === 'verified'
  )
}

export function getEventPhase(event, now = Date.now()) {
  const start = new Date(event.startAt).getTime()
  const end = new Date(event.endAt).getTime()

  if (
    !Number.isFinite(start) ||
    !Number.isFinite(end) ||
    end <= start
  ) {
    return 'unknown'
  }

  if (now >= end) return 'past'
  if (now >= start) return 'ongoing'

  return 'upcoming'
}

export function formatEventDate(value, timezone = 'UTC') {
  if (!value) return ''

  const date = new Date(value)

  if (!Number.isFinite(date.getTime())) return ''

  try {
    return new Intl.DateTimeFormat('en-GB', {
      dateStyle: 'medium',
      timeStyle: 'short',
      timeZone: timezone,
    }).format(date)
  } catch {
    return ''
  }
}

export function getFormatLabel(format) {
  const labels = {
    online: 'Online',
    'in-person': 'In Person',
    hybrid: 'Hybrid',
  }

  return labels[format] || 'Not specified'
}

export function getPriceLabel(event) {
  if (event.priceType === 'free') return 'Free'

  if (event.priceType === 'paid') {
    return event.priceDetails || 'Paid'
  }

  return 'Price not confirmed'
}

export function getEventLocation(event) {
  if (event.format === 'online') {
    return event.onlinePlatform || 'Online'
  }

  return [event.city, event.country]
    .filter(Boolean)
    .join(', ')
}

export function getSafeUrl(value) {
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

export function getSafeImage(value) {
  if (typeof value !== 'string') return ''

  if (
    /^\/images\/[a-zA-Z0-9/_.-]+$/.test(value) &&
    !value.includes('..')
  ) {
    return value
  }

  return getSafeUrl(value)
}
