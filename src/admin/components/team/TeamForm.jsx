import MediaPickerButton from '../media/MediaPickerButton'
import { useState } from 'react'

import {
  FiX,
  FiUser,
  FiEye,
  FiSave,
  FiSend,
} from 'react-icons/fi'

import {
  emptyTeamMember,
  teamCountries,
  teamRoles,
  teamSocialPlatforms,
} from '../../config/teamConfig'

import {
  prepareTeamMember,
} from '../../services/teamService'

import TeamPreview from './TeamPreview'

const inputClass =
  'mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-100'

function Field({
  label,
  value,
  onChange,
  type = 'text',
  maxLength,
  required = false,
  placeholder,
  min,
  max,
}) {
  return (
    <label className="block text-sm font-semibold text-slate-700">

      {label}

      <input
        type={type}
        value={value}
        onChange={event => onChange(event.target.value)}
        maxLength={maxLength}
        required={required}
        placeholder={placeholder}
        min={min}
        max={max}
        className={inputClass}
      />

    </label>
  )
}

function getInitialForm(member) {

  const initial = { ...emptyTeamMember }

  if (member) {
    for (const key of Object.keys(initial)) {
      initial[key] = member[key] ?? initial[key]
    }
  }

  return initial
}

export default function TeamForm({
  member,
  onSave,
  onClose,
}) {

  const [form, setForm] = useState(
    () => getInitialForm(member)
  )

  const [preview, setPreview] = useState(false)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [imageError, setImageError] = useState(false)

  function change(field, value) {

    setForm(previous => ({
      ...previous,
      [field]: value,

      ...(
        ['name', 'role', 'country', 'image',
          'description', 'signLanguage',
          ...teamSocialPlatforms
        ].includes(field)
          ? { consent: false }
          : {}
      ),
    }))

    setError('')

    if (field === 'image') {
      setImageError(false)
    }
  }

  function changeCountry(code) {

    const country = teamCountries.find(
      item => item.code === code
    )

    if (!country) return

    setForm(previous => ({
      ...previous,
      country: country.name,
      flag: country.code,
      consent: false,
    }))
  }

  function selectPhoto(event) {

    const file = event.target.files?.[0]

    if (!file) return

    const valid =
      /^[a-zA-Z0-9_-]+\.(webp|jpg|jpeg|png|avif)$/
        .test(file.name)

    if (!valid) {
      setError(
        'Use a supported image with a simple lowercase extension.'
      )
      return
    }

    change(
      'image',
      `/images/team/${file.name}`
    )
  }

  async function handleSubmit(event) {

    event.preventDefault()

    if (saving) return

    const status =
      event.nativeEvent.submitter?.value || 'draft'

    setError('')

    try {

      const data = prepareTeamMember({
        ...form,
        status,
      })

      if (status === 'published') {

        if (!window.confirm(
          'Confirm that this member approved their public profile.'
        )) return

        if (data.image) {

          const response = await fetch(data.image, {
            method: 'HEAD',
            cache: 'no-store',
          })

          const contentType =
            response.headers.get('content-type') || ''

          if (
            !response.ok ||
            !contentType.startsWith('image/')
          ) {
            throw new Error(
              'Profile photo not found. Copy it into public/images/team first.'
            )
          }
        }
      }

      if (
        member?.status === 'published' &&
        status === 'draft'
      ) {
        if (!window.confirm(
          'Move this member back to draft? The public website will change after export and deployment.'
        )) return
      }

      setSaving(true)

      await onSave(data)

    } catch (error) {

      setError(error.message || 'Unable to save member.')

    } finally {

      setSaving(false)

    }
  }

  if (preview) {
    return (
      <TeamPreview
        member={form}
        onClose={() => setPreview(false)}
      />
    )
  }

  const safeImage =
    /^\/images\/team\/[a-zA-Z0-9_-]+\.(webp|jpg|jpeg|png|avif)$/
      .test(form.image)

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-8"
    >

      <div className="flex items-start justify-between border-b border-slate-100 pb-5">

        <div>
          <h2 className="text-2xl font-bold text-slate-900">
            {member ? 'Edit Team Member' : 'Add Team Member'}
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            Manage approved community profiles.
          </p>
        </div>

        <button
          type="button"
          onClick={onClose}
          disabled={saving}
          aria-label="Close form"
          className="rounded-xl p-3 hover:bg-slate-100"
        >
          <FiX size={22} />
        </button>

      </div>

      {/* Profile photo */}

      <section className="mt-6 rounded-2xl bg-slate-50 p-5">

        <h3 className="font-bold text-slate-900">
          Profile Photo
        </h3>

        <div className="mt-4 flex flex-col gap-5 sm:flex-row sm:items-center">

          <div className="flex h-32 w-32 shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-violet-100 text-violet-400">

            {safeImage && !imageError ? (
              <img
                src={form.image}
                alt="Profile preview"
                onError={() => setImageError(true)}
                className="h-full w-full object-cover"
              />
            ) : (
              <FiUser size={55} />
            )}

          </div>

          <div className="min-w-0 flex-1">

            <MediaPickerButton
              value={form.image}
              category="team"
              restrictCategory={true}
              onChange={url => change('image', url)}
            />

            <Field
              label="Local image path"
              value={form.image}
              onChange={value => change('image', value)}
              placeholder="/images/team/member.webp"
              maxLength={500}
            />

            <label className="mt-3 block text-sm font-semibold text-slate-700">

              Select local image

              <input
                type="file"
                accept=".webp,.jpg,.jpeg,.png,.avif"
                onChange={selectPhoto}
                className="mt-2 block w-full text-sm text-slate-500"
              />

            </label>

            <p className="mt-3 text-xs leading-6 text-slate-500">
              Copy your approved photo into public/images/team
              before selecting it. This selector sets the path
              only; it does not upload the file.
            </p>

            {imageError && (
              <p className="mt-2 text-sm text-amber-700">
                Image not found in the local library.
              </p>
            )}

            {form.image && (
              <button
                type="button"
                onClick={() => change('image', '')}
                className="mt-3 text-sm font-semibold text-red-600"
              >
                Remove photo
              </button>
            )}

          </div>

        </div>

      </section>

      {/* Basic information */}

      <section className="mt-8">

        <h3 className="mb-5 font-bold text-slate-900">
          Basic Information
        </h3>

        <div className="grid gap-5 md:grid-cols-2">

          <Field
            label="Full name"
            value={form.name}
            onChange={value => change('name', value)}
            maxLength={100}
            required
          />

          <label className="block text-sm font-semibold text-slate-700">

            Team role

            <select
              value={form.role}
              onChange={event => change('role', event.target.value)}
              className={inputClass}
            >
              {teamRoles.map(role => (
                <option key={role} value={role}>
                  {role}
                </option>
              ))}
            </select>

          </label>

          <label className="block text-sm font-semibold text-slate-700">

            Country

            <div className="flex items-center gap-3">

              <span
                aria-hidden="true"
                className={`fi fi-${form.flag} mt-2 text-2xl`}
              />

              <select
                value={form.flag}
                onChange={event => changeCountry(event.target.value)}
                className={inputClass}
              >
                {teamCountries.map(country => (
                  <option
                    key={country.code}
                    value={country.code}
                  >
                    {country.name}
                  </option>
                ))}
              </select>

            </div>

          </label>

          <Field
            label="Sign languages"
            value={form.signLanguage}
            onChange={value => change('signLanguage', value)}
            placeholder="ISL, ASL, FSL"
            maxLength={150}
          />

        </div>

        <label className="mt-5 block text-sm font-semibold text-slate-700">

          Biography

          <textarea
            rows={6}
            value={form.description}
            onChange={event => change('description', event.target.value)}
            maxLength={2000}
            placeholder="Introduce this community member..."
            className={inputClass}
          />

          <span className="mt-1 block text-right text-xs font-normal text-slate-500">
            {form.description.length}/2000
          </span>

        </label>

      </section>

      {/* Social links */}

      <section className="mt-8 border-t border-slate-100 pt-6">

        <h3 className="font-bold text-slate-900">
          Social Links
        </h3>

        <p className="mt-1 text-sm text-slate-500">
          Optional public HTTPS profile links.
        </p>

        <div className="mt-5 grid gap-5 md:grid-cols-2">

          {teamSocialPlatforms.map(platform => (
            <Field
              key={platform}
              label={
                platform === 'linkedin'
                  ? 'LinkedIn'
                  : platform === 'youtube'
                    ? 'YouTube'
                    : platform.charAt(0).toUpperCase() +
                      platform.slice(1)
              }
              type="url"
              value={form[platform]}
              onChange={value => change(platform, value)}
              maxLength={2048}
              placeholder="https://..."
            />
          ))}

        </div>

      </section>

      {/* Publishing settings */}

      <section className="mt-8 border-t border-slate-100 pt-6">

        <h3 className="mb-5 font-bold text-slate-900">
          Publishing Settings
        </h3>

        <div className="max-w-xs">
          <Field
            label="Display order"
            type="number"
            value={form.displayOrder}
            onChange={value => change('displayOrder', value)}
            min={0}
            max={9999}
            required
          />
        </div>

        <p className="mt-2 text-xs text-slate-500">
          Smaller numbers appear first on the team page.
        </p>

        <label className="mt-5 flex items-center gap-3 text-sm font-medium text-slate-700">

          <input
            type="checkbox"
            checked={form.featured}
            onChange={event => change('featured', event.target.checked)}
            className="h-4 w-4 accent-violet-600"
          />

          Featured team member

        </label>

        <label className="mt-5 flex items-start gap-3 rounded-xl border border-violet-200 bg-violet-50 p-4 text-sm leading-6 text-violet-900">

          <input
            type="checkbox"
            checked={form.consent}
            onChange={event => change('consent', event.target.checked)}
            className="mt-1 h-4 w-4 shrink-0 accent-violet-600"
          />

          I confirm that this member has approved the
          publication of their name, photo, biography
          and social links.

        </label>

        <p className="mt-2 text-xs text-slate-500">
          Consent must be reconfirmed after editing public
          profile information.
        </p>

      </section>

      {error && (
        <div
          role="alert"
          className="mt-6 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"
        >
          {error}
        </div>
      )}

      {/* Form actions */}

      <div className="mt-8 flex flex-wrap justify-end gap-3 border-t border-slate-100 pt-6">

        <button
          type="button"
          disabled={saving}
          onClick={() => setPreview(true)}
          className="flex items-center gap-2 rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50"
        >
          <FiEye />
          Preview
        </button>

        <button
          type="submit"
          value="draft"
          disabled={saving}
          className="flex items-center gap-2 rounded-xl border border-violet-200 px-5 py-3 text-sm font-semibold text-violet-700 disabled:opacity-50"
        >
          <FiSave />
          {saving ? 'Saving...' : 'Save Draft'}
        </button>

        <button
          type="submit"
          value="published"
          disabled={saving}
          className="flex items-center gap-2 rounded-xl bg-violet-600 px-5 py-3 text-sm font-semibold text-white hover:bg-violet-700 disabled:opacity-50"
        >
          <FiSend />
          {saving ? 'Saving...' : 'Publish Member'}
        </button>

      </div>

      <p className="mt-4 text-right text-xs text-slate-500">
        Publishing saves to the CMS. Public website
        synchronization is a separate step.
      </p>

    </form>
  )
}

