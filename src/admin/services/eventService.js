import {
  collection,
  doc,
  getDoc,
  getDocs,
  updateDoc,
  deleteDoc,
  query,
  orderBy,
  serverTimestamp,
  runTransaction,
  Timestamp,
} from 'firebase/firestore'

import { db } from '../config/firebase'

const eventsRef = collection(db, 'events')

export function generateEventSlug(title) {
  return title
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

export async function getEvents() {
  const snapshot = await getDocs(
    query(eventsRef, orderBy('startAt', 'asc'))
  )

  return snapshot.docs.map((item) => ({
    ...item.data(),
    id: item.id,
  }))
}

export async function getEvent(id) {
  const snapshot = await getDoc(
    doc(db, 'events', id)
  )

  if (!snapshot.exists()) {
    throw new Error('Event not found.')
  }

  return {
    ...snapshot.data(),
    id: snapshot.id,
  }
}

function isHttpsUrl(value) {
  try {
    const url = new URL(value)

    return url.protocol === 'https:'
      && !url.username
      && !url.password
  } catch {
    return false
  }
}

function prepareEvent(data) {
  const start = new Date(data.startAt)
  const end = new Date(data.endAt)

  if (
    !Number.isFinite(start.getTime()) ||
    !Number.isFinite(end.getTime())
  ) {
    throw new Error('Invalid event date or time.')
  }

  if (end.getTime() <= start.getTime()) {
    throw new Error('End time must be after start time.')
  }

  const verified =
    data.verificationStatus === 'verified'

  if (data.status === 'published' && !verified) {
    throw new Error('Verify the event before publishing.')
  }

  if (verified && !isHttpsUrl(data.sourceUrl)) {
    throw new Error('A valid official event source is required.')
  }

  if (
    data.registrationUrl &&
    !isHttpsUrl(data.registrationUrl)
  ) {
    throw new Error('Invalid registration URL.')
  }

  return {
    ...data,
    startAt: Timestamp.fromDate(start),
    endAt: Timestamp.fromDate(end),
    verifiedAt: verified ? serverTimestamp() : null,
  }
}

export async function createEvent(data) {
  const event = prepareEvent(data)

  const reference = doc(db, 'events', event.slug)

  await runTransaction(db, async (transaction) => {
    const snapshot = await transaction.get(reference)

    if (snapshot.exists()) {
      throw new Error('An event with this slug already exists.')
    }

    transaction.set(reference, {
      ...event,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    })
  })

  return reference.id
}

export async function updateEvent(id, data) {
  const event = prepareEvent(data)

  await updateDoc(doc(db, 'events', id), {
    ...event,
    slug: id,
    updatedAt: serverTimestamp(),
  })
}

export async function deleteEvent(id) {
  await deleteDoc(doc(db, 'events', id))
}

export function getEventPhase(event, now = Date.now()) {
  if (event.status === 'cancelled') return 'cancelled'
  if (event.status === 'draft') return 'draft'

  const start = event.startAt?.toMillis?.()
    ?? new Date(event.startAt).getTime()

  const end = event.endAt?.toMillis?.()
    ?? new Date(event.endAt).getTime()

  if (!Number.isFinite(start) || !Number.isFinite(end)) {
    return 'unknown'
  }

  if (now >= end) return 'past'
  if (now >= start) return 'ongoing'

  return 'upcoming'
}

export function formatEventDate(value, timezone = 'UTC') {
  if (!value) return '-'

  const date = value.toDate?.() || new Date(value)

  if (!Number.isFinite(date.getTime())) return '-'

  try {
    return new Intl.DateTimeFormat('en-GB', {
      dateStyle: 'medium',
      timeStyle: 'short',
      timeZone: timezone,
    }).format(date)
  } catch {
    return 'Invalid timezone'
  }
}
