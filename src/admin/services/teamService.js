import {
  collection,
  doc,
  getDocsFromServer,
  getDocFromServer,
  addDoc,
  updateDoc,
  deleteDoc,
  serverTimestamp,
} from 'firebase/firestore'

import { db } from '../config/firebase'

import {
  teamRoles,
  teamStatuses,
  teamCountries,
  teamSocialPlatforms,
} from '../config/teamConfig'

const teamRef = collection(db, 'teamMembers')

function cleanText(value, field, limit) {
  const text = String(value ?? '').trim()

  if (text.length > limit) {
    throw new Error(
      `${field} must not exceed ${limit} characters.`
    )
  }

  return text
}

function validateUrl(value, field) {
  if (!value) return ''

  let url

  try {
    url = new URL(value)
  } catch {
    throw new Error(`${field} contains an invalid URL.`)
  }

  if (
    url.protocol !== 'https:' ||
    url.username ||
    url.password
  ) {
    throw new Error(`${field} must use a safe HTTPS URL.`)
  }

  return value
}

function validateImage(value) {
  if (!value) return ''

  const valid =
    /^\/images\/team\/[a-zA-Z0-9_-]+\.(webp|jpg|jpeg|png|avif)$/i.test(value)

  if (!valid) {
    throw new Error(
      'Use a local profile image inside /images/team/.'
    )
  }

  return value
}

export function prepareTeamMember(data) {

  const limits = {
    name: 100,
    role: 80,
    country: 100,
    flag: 2,
    image: 500,
    description: 2000,
    signLanguage: 150,
    website: 2048,
    instagram: 2048,
    linkedin: 2048,
    youtube: 2048,
    status: 20,
  }

  const result = {}

  for (const [field, limit] of Object.entries(limits)) {
    result[field] = cleanText(
      data[field],
      field,
      limit
    )
  }

  if (!result.name) {
    throw new Error('Member name is required.')
  }

  if (!teamRoles.includes(result.role)) {
    throw new Error('Invalid team role.')
  }

  if (!teamStatuses.includes(result.status)) {
    throw new Error('Invalid member status.')
  }

  const country = teamCountries.find(
    item =>
      item.name === result.country &&
      item.code === result.flag
  )

  if (!country) {
    throw new Error('Invalid country or flag.')
  }

  result.image = validateImage(result.image)

  for (const platform of teamSocialPlatforms) {
    result[platform] = validateUrl(
      result[platform],
      platform
    )
  }

  result.displayOrder = Number(
    data.displayOrder ?? 0
  )

  if (
    !Number.isInteger(result.displayOrder) ||
    result.displayOrder < 0 ||
    result.displayOrder > 9999
  ) {
    throw new Error(
      'Display order must be between 0 and 9999.'
    )
  }

  result.featured = data.featured === true
  result.consent = data.consent === true

  if (result.status === 'published') {

    if (!result.consent) {
      throw new Error(
        'Member consent is required before publishing.'
      )
    }

    if (!result.description) {
      throw new Error(
        'A biography is required before publishing.'
      )
    }

    if (
      result.name.toLowerCase() === 'member name'
    ) {
      throw new Error(
        'Placeholder members cannot be published.'
      )
    }
  }

  return result
}

export async function getTeamMembers() {

  const snapshot = await getDocsFromServer(teamRef)

  return snapshot.docs
    .map(item => ({
      ...item.data(),
      id: item.id,
    }))
    .sort((a, b) =>
      a.displayOrder - b.displayOrder ||
      a.name.localeCompare(b.name)
    )
}

export async function getTeamMember(id) {

  const snapshot = await getDocFromServer(
    doc(db, 'teamMembers', id)
  )

  if (!snapshot.exists()) {
    throw new Error('Team member not found.')
  }

  return {
    ...snapshot.data(),
    id: snapshot.id,
  }
}

export async function createTeamMember(data) {

  const member = prepareTeamMember(data)

  const reference = await addDoc(teamRef, {
    ...member,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  })

  return reference.id
}

export async function updateTeamMember(id, data) {

  const member = prepareTeamMember(data)

  await updateDoc(
    doc(db, 'teamMembers', id),
    {
      ...member,
      updatedAt: serverTimestamp(),
    }
  )
}

export async function deleteTeamMember(id) {

  await deleteDoc(
    doc(db, 'teamMembers', id)
  )
}
