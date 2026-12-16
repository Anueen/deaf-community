import {
  collection,
  doc,
  getDocFromServer,
  getDocsFromServer,
  updateDoc,
  deleteDoc,
  runTransaction,
  serverTimestamp,
} from 'firebase/firestore'

import { db } from '../config/firebase'

import {
  languageRegions,
  languageColors,
  languageStatuses,
} from '../config/languageConfig'

const languagesRef = collection(db, 'languages')

export function generateLanguageSlug(name) {
  return name
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

function prepareLanguage(data) {
  const limits = {
    name: 150,
    code: 20,
    slug: 160,
    country: 100,
    region: 50,
    flag: 2,
    color: 100,
    description: 500,
    introduction: 10000,
    culture: 10000,
    sourceUrl: 2048,
    seoTitle: 70,
    seoDescription: 160,
    status: 20,
  }

  const result = {}

  for (const [field, limit] of Object.entries(limits)) {
    const value = String(data[field] ?? '').trim()

    if (value.length > limit) {
      throw new Error(`${field} is too long.`)
    }

    result[field] = value
  }

  if (!result.name || !result.code) {
    throw new Error('Language name and code are required.')
  }

  if (
    !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(result.slug)
  ) {
    throw new Error('Invalid language slug.')
  }

  if (!languageRegions.includes(result.region)) {
    throw new Error('Invalid region.')
  }

  if (!languageStatuses.includes(result.status)) {
    throw new Error('Invalid status.')
  }

  if (
    !languageColors.some(
      item => item.value === result.color
    )
  ) {
    throw new Error('Invalid language color.')
  }

  if (!/^[a-z]{2}$/.test(result.flag)) {
    throw new Error('Invalid country flag.')
  }

  if (result.sourceUrl) {
    const url = new URL(result.sourceUrl)

    if (
      url.protocol !== 'https:' ||
      url.username ||
      url.password
    ) {
      throw new Error('Source must be a valid HTTPS URL.')
    }
  }

  if (result.status === 'published') {
    if (
      !result.country ||
      !result.description ||
      !result.introduction ||
      !result.culture ||
      !result.sourceUrl
    ) {
      throw new Error(
        'Complete language information and source URL before publishing.'
      )
    }
  }

  result.featured = data.featured === true

  return result
}

export async function getLanguages() {
  const snapshot = await getDocsFromServer(languagesRef)

  return snapshot.docs
    .map(item => ({
      ...item.data(),
      id: item.id,
    }))
    .sort((a, b) => a.name.localeCompare(b.name))
}

export async function getLanguage(id) {
  const snapshot = await getDocFromServer(
    doc(db, 'languages', id)
  )

  if (!snapshot.exists()) {
    throw new Error('Language not found.')
  }

  return {
    ...snapshot.data(),
    id: snapshot.id,
  }
}

export async function createLanguage(data) {
  const language = prepareLanguage(data)

  const reference = doc(
    db,
    'languages',
    language.slug
  )

  await runTransaction(db, async transaction => {
    const snapshot = await transaction.get(reference)

    if (snapshot.exists()) {
      throw new Error('Language slug already exists.')
    }

    transaction.set(reference, {
      ...language,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    })
  })

  return language.slug
}

export async function updateLanguage(id, data) {
  const language = prepareLanguage({
    ...data,
    slug: id,
  })

  await updateDoc(doc(db, 'languages', id), {
    ...language,
    updatedAt: serverTimestamp(),
  })
}

export async function deleteLanguage(id) {
  await deleteDoc(doc(db, 'languages', id))
}
