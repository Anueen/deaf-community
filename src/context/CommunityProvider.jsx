import { useEffect, useState } from 'react'
import { CommunityContext } from './communityContext'

import {
  communityPlatforms,
  validateCommunityUrl,
} from '../admin/config/communityConfig'

const emptyLinks = Object.fromEntries(
  communityPlatforms.map(platform => [platform.id, ''])
)

export default function CommunityProvider({ children }) {

  const [links, setLinks] = useState(emptyLinks)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {

    let active = true
    let unsubscribe

    async function connect() {

      try {

        const [{ db }, { doc, onSnapshot }] =
          await Promise.all([
            import('../admin/config/firebase'),
            import('firebase/firestore'),
          ])

        if (!active) return

        unsubscribe = onSnapshot(
          doc(db, 'publicContent', 'communityLinks'),
          snapshot => {

            const data = snapshot.data() || {}

            const safeLinks = Object.fromEntries(
              communityPlatforms.map(platform => {

                try {
                  return [
                    platform.id,
                    validateCommunityUrl(
                      platform.id,
                      data[platform.id] || ''
                    ),
                  ]
                } catch {
                  return [platform.id, '']
                }

              })
            )

            setLinks(safeLinks)
            setLoading(false)
            setError(null)

          },
          err => {
            setLinks(emptyLinks)
            setError(err.message)
            setLoading(false)
          }
        )

      } catch (err) {

        if (!active) return

        setLinks(emptyLinks)
        setError(err.message)
        setLoading(false)

      }
    }

    connect()

    return () => {
      active = false
      unsubscribe?.()
    }

  }, [])

  return (
    <CommunityContext.Provider
      value={{ links, loading, error }}
    >
      {children}
    </CommunityContext.Provider>
  )
}
