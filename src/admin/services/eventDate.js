import { DateTime } from 'luxon'

export function toEventISO(value, timezone) {
  if (!value || !timezone) {
    throw new Error('Event date, time and timezone are required.')
  }

  const date = DateTime.fromISO(value, {
    zone: timezone,
  })

  if (!date.isValid) {
    throw new Error('Invalid event date or timezone.')
  }

  if (date.toFormat("yyyy-MM-dd'T'HH:mm") !== value) {
    throw new Error('This local time does not exist in the selected timezone.')
  }

  if (date.getPossibleOffsets().length > 1) {
    throw new Error('This time is ambiguous due to daylight saving. Choose another time.')
  }

  return date.toUTC().toISO()
}

export function toEventInput(value, timezone = 'UTC') {
  if (!value) return ''

  const date = value.toDate?.() || new Date(value)

  const result = DateTime.fromJSDate(date, {
    zone: timezone,
  })

  return result.isValid
    ? result.toFormat("yyyy-MM-dd'T'HH:mm")
    : ''
}
