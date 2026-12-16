import CommunityExport from '../components/publishing/CommunityExport'
import {
  useEffect,
  useState,
} from 'react'

import {
  FiGlobe,
  FiLink,
  FiCheckCircle,
  FiRefreshCw,
  FiSave,
  FiEye,
  FiShield,
} from 'react-icons/fi'

import {
  communityPlatforms,
  emptyCommunityLinks,
  validateCommunityUrl,
} from '../config/communityConfig'

import {
  getCommunityLinks,
  saveCommunityLinks,
  prepareCommunityLinks,
} from '../services/communityService'

import PlatformCard from '../components/community/PlatformCard'
import CommunityPreview from '../components/community/CommunityPreview'

function StatCard({
  label,
  value,
  icon: Icon,
  color,
}) {

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5">

      <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${color}`}>
        <Icon size={23} />
      </div>

      <p className="mt-4 text-sm font-medium text-slate-500">
        {label}
      </p>

      <p className="mt-1 text-3xl font-bold text-slate-900">
        {value}
      </p>

    </div>
  )
}

export default function Community() {

  const [links, setLinks] = useState(
    () => structuredClone(emptyCommunityLinks)
  )

  const [savedLinks, setSavedLinks] = useState(null)

  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [preview, setPreview] = useState(false)
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')

  const dirty =
    savedLinks !== null &&
    JSON.stringify(links) !== JSON.stringify(savedLinks)

  useEffect(() => {

    let active = true

    getCommunityLinks()
      .then(data => {

        if (!active) return

        setLinks(data)
        setSavedLinks(structuredClone(data))

      })
      .catch(error => {

        if (active) {
          setError(error.message)
        }

      })
      .finally(() => {

        if (active) {
          setLoading(false)
        }

      })

    return () => {
      active = false
    }

  }, [])

  useEffect(() => {

    if (!dirty) return

    function handleBeforeUnload(event) {

      event.preventDefault()
      event.returnValue = ''

    }

    window.addEventListener(
      'beforeunload',
      handleBeforeUnload
    )

    return () => {
      window.removeEventListener(
        'beforeunload',
        handleBeforeUnload
      )
    }

  }, [dirty])

  async function handleRefresh() {

    if (dirty && !window.confirm(
      'Discard unsaved changes and reload Firebase settings?'
    )) return

    setLoading(true)
    setError('')
    setMessage('')

    try {

      const data = await getCommunityLinks()

      setLinks(data)
      setSavedLinks(structuredClone(data))

    } catch (error) {

      setError(
        error.message || 'Unable to load settings.'
      )

    } finally {

      setLoading(false)

    }
  }

  function handleChange(platformId, value) {

    setLinks(previous => ({
      ...previous,
      [platformId]: value,
    }))

    setError('')
    setMessage('')
  }

  async function handleSave(event) {

    event.preventDefault()

    if (
      saving ||
      loading ||
      savedLinks === null ||
      !dirty
    ) return

    setError('')
    setMessage('')

    try {

      const data = prepareCommunityLinks(links)

      setSaving(true)

      const saved = await saveCommunityLinks(data)

      setLinks(saved)
      setSavedLinks(structuredClone(saved))

      setMessage(
        'Community links saved successfully.'
      )

    } catch (error) {

      setError(
        error.message || 'Unable to save settings.'
      )

    } finally {

      setSaving(false)

    }
  }

  function handleReset() {

    if (!savedLinks || !dirty) return

    if (!window.confirm(
      'Discard all unsaved changes?'
    )) return

    setLinks(structuredClone(savedLinks))
    setError('')
    setMessage('')

  }

  const configured = communityPlatforms.filter(
    platform => {

      try {

        return Boolean(
          validateCommunityUrl(
            platform.id,
            links[platform.id].url
          )
        )

      } catch {

        return false

      }
    }
  )

  const enabled = configured.filter(
    platform => links[platform.id].enabled
  )

  if (preview) {

    return (
      <CommunityPreview
        links={links}
        onClose={() => setPreview(false)}
      />
    )

  }

  return (
    <div className="space-y-6">

      {/* Page Heading */}

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

        <div>

          <h1 className="text-3xl font-bold tracking-tight text-slate-900">
            Community Links
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            Manage official community platforms and invitations.
          </p>

        </div>

        <button
          type="button"
          onClick={handleRefresh}
          disabled={loading || saving}
          className="flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 disabled:opacity-50"
        >

          <FiRefreshCw
            className={loading ? 'animate-spin' : ''}
          />

          Refresh

        </button>

      </div>

      {/* Statistics */}

      <div className="grid gap-4 sm:grid-cols-3">

        <StatCard
          label="Supported Platforms"
          value={communityPlatforms.length}
          icon={FiGlobe}
          color="bg-violet-100 text-violet-700"
        />

        <StatCard
          label="Configured Links"
          value={loading || !savedLinks ? '-' : configured.length}
          icon={FiLink}
          color="bg-blue-100 text-blue-700"
        />

        <StatCard
          label="Enabled Platforms"
          value={loading || !savedLinks ? '-' : enabled.length}
          icon={FiCheckCircle}
          color="bg-green-100 text-green-700"
        />

      </div>

      {/* Messages */}

      {error && (
        <div
          role="alert"
          className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"
        >
          {error}
        </div>
      )}

      {message && (
        <div
          role="status"
          className="rounded-xl border border-green-200 bg-green-50 p-4 text-sm text-green-700"
        >
          {message}
        </div>
      )}

      {dirty && (
        <div
          role="status"
          className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800"
        >
          You have unsaved changes.
        </div>
      )}

      {/* Platform Settings */}

      {loading ? (

        <div className="rounded-2xl border border-slate-200 bg-white py-20 text-center">

          <FiRefreshCw
            size={30}
            className="mx-auto animate-spin text-violet-600"
          />

          <p className="mt-4 text-sm text-slate-500">
            Loading community settings...
          </p>

        </div>

      ) : savedLinks === null ? (

        <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center">

          <p className="font-semibold text-slate-700">
            Unable to load community settings.
          </p>

          <button
            type="button"
            onClick={handleRefresh}
            className="mt-4 font-semibold text-violet-700"
          >
            Try Again
          </button>

        </div>

      ) : (

        <form
          onSubmit={handleSave}
          className="space-y-6"
        >

          <div className="grid gap-5 xl:grid-cols-2">

            {communityPlatforms.map(platform => (

              <PlatformCard
                key={platform.id}
                platform={platform}
                value={links[platform.id]}
                disabled={saving}
                onChange={value =>
                  handleChange(platform.id, value)
                }
              />

            ))}

          </div>

          {/* Actions */}

          <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5">

            <p className="text-sm text-slate-500">

              {dirty
                ? 'Changes are not saved yet.'
                : 'No unsaved changes.'}

            </p>

            <div className="flex flex-wrap gap-3">

              <button
                type="button"
                onClick={handleReset}
                disabled={!dirty || saving}
                className="rounded-xl border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-600 disabled:opacity-40"
              >
                Reset Changes
              </button>

              <button
                type="button"
                onClick={() => setPreview(true)}
                disabled={saving}
                className="flex items-center gap-2 rounded-xl border border-violet-200 px-4 py-3 text-sm font-semibold text-violet-700"
              >
                <FiEye />
                Preview
              </button>

              <button
                type="submit"
                disabled={!dirty || saving}
                className="flex items-center gap-2 rounded-xl bg-violet-600 px-5 py-3 text-sm font-semibold text-white hover:bg-violet-700 disabled:cursor-not-allowed disabled:opacity-50"
              >
                <FiSave />

                {saving ? 'Saving...' : 'Save Changes'}

              </button>

            </div>

          </div>

        </form>

      )}

      {!loading && savedLinks !== null && (
        <CommunityExport
          disabled={dirty || saving}
        />
      )}

      {/* Publishing Information */}

      <div className="flex items-start gap-3 rounded-2xl border border-violet-200 bg-violet-50 p-5">

        <FiShield
          size={23}
          className="shrink-0 text-violet-600"
        />

        <div>

          <h2 className="font-bold text-violet-900">
            Secure Publishing
          </h2>

          <p className="mt-2 text-sm leading-6 text-violet-700">
            Community settings are stored privately in Firebase.
            Only enabled links will be included in the public
            website export. Saving settings does not automatically
            update the live website.
          </p>

        </div>

      </div>

    </div>
  )
}

