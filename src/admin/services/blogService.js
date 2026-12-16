import {
  collection,
  doc,
  getDocs,
  updateDoc,
  deleteDoc,
  query,
  orderBy,
  serverTimestamp,
  runTransaction,
} from 'firebase/firestore'

import { db } from '../config/firebase'

const blogsRef = collection(db, 'blogs')

export function generateSlug(title) {
  return title
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

export async function getBlogs() {
  const snapshot = await getDocs(
    query(blogsRef, orderBy('createdAt', 'desc'))
  )

  return snapshot.docs.map((item) => ({
    ...item.data(),
    id: item.id,
  }))
}

export async function createBlog(data) {
  const reference = doc(blogsRef, data.slug)

  await runTransaction(db, async (transaction) => {
    const existing = await transaction.get(reference)

    if (existing.exists()) {
      throw new Error('A blog with this slug already exists.')
    }

    transaction.set(reference, {
      ...data,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    })
  })
}

export async function updateBlog(id, data) {
  await updateDoc(doc(blogsRef, id), {
    ...data,
    slug: id,
    updatedAt: serverTimestamp(),
  })
}

export async function deleteBlog(id) {
  await deleteDoc(doc(blogsRef, id))
}
