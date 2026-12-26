import { readFileSync } from 'node:fs'
import assert from 'node:assert/strict'

import {
  initializeTestEnvironment,
  assertSucceeds,
  assertFails,
} from '@firebase/rules-unit-testing'

import {
  doc,
  getDoc,
  setDoc,
  writeBatch,
  serverTimestamp,
} from 'firebase/firestore'

const env = await initializeTestEnvironment({
  projectId: 'demo-deaf-community',
  firestore: {
    host: '127.0.0.1',
    port: 8080,
    rules: readFileSync('firestore.rules', 'utf8'),
  },
})

let passed = 0
let failed = 0

const platforms = [
  'discord',
  'telegram',
  'whatsapp',
  'instagram',
  'youtube',
  'facebook',
]

const settings = Object.fromEntries(
  platforms.map(id => [
    id,
    { url: '', enabled: false },
  ])
)

settings.discord = {
  url: 'https://discord.gg/test-invite',
  enabled: true,
}

settings.telegram = {
  url: 'https://t.me/test-community',
  enabled: false,
}

function publicData(data) {
  return Object.fromEntries(
    platforms.map(id => [
      id,
      data[id].enabled ? data[id].url : '',
    ])
  )
}

function privateRef(db) {
  return doc(db, 'settings', 'communityLinks')
}

function publicRef(db) {
  return doc(db, 'publicContent', 'communityLinks')
}

function saveBoth(db, data, published = publicData(data)) {
  const batch = writeBatch(db)

  batch.set(privateRef(db), {
    ...data,
    updatedAt: serverTimestamp(),
  })

  batch.set(publicRef(db), {
    ...published,
    updatedAt: serverTimestamp(),
  })

  return batch.commit()
}

async function test(name, run) {
  try {
    await run()
    passed++
    console.log(`PASS: ${name}`)
  } catch (error) {
    failed++
    console.error(`FAIL: ${name}`, error.message)
  }
}

try {
  await env.clearFirestore()

  await env.withSecurityRulesDisabled(async context => {
    const db = context.firestore()

    for (const role of ['owner', 'admin', 'editor']) {
      await setDoc(doc(db, 'admins', role), {
        name: role,
        role,
        active: true,
      })
    }

    await setDoc(doc(db, 'admins', 'disabled'), {
      name: 'Disabled Admin',
      role: 'admin',
      active: false,
    })
  })

  const owner = env.authenticatedContext('owner').firestore()
  const admin = env.authenticatedContext('admin').firestore()
  const editor = env.authenticatedContext('editor').firestore()
  const disabled = env.authenticatedContext('disabled').firestore()
  const guest = env.unauthenticatedContext().firestore()

  await test('Owner atomic save', async () => {
    await assertSucceeds(saveBoth(owner, settings))
  })

  await test('Administrator atomic save', async () => {
    await assertSucceeds(saveBoth(admin, settings))
  })

  await test('Anonymous public read', async () => {
    const snapshot = await assertSucceeds(
      getDoc(publicRef(guest))
    )
    assert.equal(snapshot.exists(), true)
  })

  await test('Anonymous private read denied', async () => {
    await assertFails(getDoc(privateRef(guest)))
  })

  await test('Editor private read denied', async () => {
    await assertFails(getDoc(privateRef(editor)))
  })

  await test('Anonymous write denied', async () => {
    await assertFails(saveBoth(guest, settings))
  })

  await test('Editor write denied', async () => {
    await assertFails(saveBoth(editor, settings))
  })

  await test('Disabled administrator write denied', async () => {
    await assertFails(saveBoth(disabled, settings))
  })

  await test('Private-only write denied', async () => {
    await assertFails(setDoc(privateRef(admin), {
      ...settings,
      updatedAt: serverTimestamp(),
    }))
  })

  await test('Public-only write denied', async () => {
    await assertFails(setDoc(publicRef(admin), {
      ...publicData(settings),
      updatedAt: serverTimestamp(),
    }))
  })

  await test('Mismatched public link denied', async () => {
    await assertFails(saveBoth(admin, settings, {
      ...publicData(settings),
      discord: 'https://discord.gg/wrong-invite',
    }))
  })

  await test('Disabled link remains private', async () => {
    const snapshot = await getDoc(publicRef(guest))

    assert.equal(snapshot.data().telegram, '')
    assert.equal(
      snapshot.data().discord,
      settings.discord.url
    )
  })

  await test('Disabled link exposure denied', async () => {
    await assertFails(saveBoth(admin, settings, {
      ...publicData(settings),
      telegram: settings.telegram.url,
    }))
  })

  await test('Invalid URL denied', async () => {
    const invalid = structuredClone(settings)

    invalid.discord.url = 'https://example.com/invite'

    await assertFails(saveBoth(admin, invalid))
  })

  await test('Unexpected public fields denied', async () => {
    await assertFails(saveBoth(admin, settings, {
      ...publicData(settings),
      secret: 'not-public',
    }))
  })

  await test('Disable Discord successfully', async () => {
    const updated = structuredClone(settings)
    updated.discord.enabled = false

    await assertSucceeds(saveBoth(admin, updated))

    const snapshot = await getDoc(publicRef(guest))
    assert.equal(snapshot.data().discord, '')
  })

} finally {
  await env.cleanup()
}

console.log('\n==============================')
console.log(`Passed: ${passed}`)
console.log(`Failed: ${failed}`)
console.log(`Total: ${passed + failed}`)
console.log('==============================')

process.exitCode = failed ? 1 : 0
