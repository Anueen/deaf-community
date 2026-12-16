import { useState } from 'react'
import DOMPurify from 'dompurify'

import {
  FiCalendar,
  FiSave,
  FiSend,
  FiX,
  FiStar,
  FiShield,
} from 'react-icons/fi'

import FeaturedImage from '../editor/FeaturedImage'
import RichTextEditor from '../editor/RichTextEditor'
import SEOEditor from '../editor/SEOEditor'

import EventPreview from './EventPreview'
import EventSchedule from './EventSchedule'
import EventAccessibility from './EventAccessibility'
import EventRegistration from './EventRegistration'
import EventVerification from './EventVerification'

import { eventCategories } from '../../config/eventConfig'

import {
  generateEventSlug,
} from '../../services/eventService'

import {
  toEventISO,
  toEventInput,
} from '../../services/eventDate'

const inputClass =
  'w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm outline-none focus:border-violet-600'

const initialForm = {
  title: '',
  slug: '',
  excerpt: '',
  content: '',
  category: 'Community Meetup',
  organizer: '',
  format: 'in-person',
  country: 'India',
  city: '',
  venue: '',
  onlinePlatform: '',
  startAt: '',
  endAt: '',
  timezone: 'Asia/Kolkata',
  signLanguage: 'Not confirmed',
  accessibility: [],
  accessibilityNotes: '',
  registrationUrl: '',
  registrationDeadline: '',
  priceType: 'not-specified',
  priceDetails: '',
  image: '',
  imageAlt: '',
  showImage: true,
  featured: false,
  seoTitle: '',
  seoDescription: '',
  ownership: 'external',
  sourceUrl: '',
  verificationStatus: 'pending',
  status: 'draft',
}

function getInitialForm(event) {
  const data = Object.fromEntries(
    Object.entries(initialForm).map(([key, value]) => [
      key,
      event?.[key] ?? value,
    ])
  )

  if (event) {
    data.startAt = toEventInput(
      event.startAt,
      data.timezone
    )

    data.endAt = toEventInput(
      event.endAt,
      data.timezone
    )
  }

  return data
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

function validImage(value) {
  return !value
    || isHttpsUrl(value)
    || (
      /^\/images\/[a-zA-Z0-9/_\-.]+$/.test(value)
      && !value.includes('..')
    )
}

function getPlainText(html) {
  const clean = DOMPurify.sanitize(html, {
    ALLOWED_TAGS: [],
    ALLOWED_ATTR: [],
  })

  return new DOMParser()
    .parseFromString(clean, 'text/html')
    .body.textContent.trim()
}

const verificationExcludedFields = [
  'verificationStatus',
  'featured',
  'seoTitle',
  'seoDescription',
  'status',
]

export default function EventForm({
  event,
  onSave,
  onClose,
}) {
  const [form, setForm] = useState(
    () => getInitialForm(event)
  )

  const [saving, setSaving] = useState(false)
  const [showPreview, setShowPreview] = useState(false)
  const [error, setError] = useState('')

  function handleChange(name, value) {
    setForm((previous) => {
      const next = {
        ...previous,
        [name]: value,
      }

      if (name === 'title' && !event) {
        next.slug = generateEventSlug(value)
      }

      if (
        previous[name] !== value
        && !verificationExcludedFields.includes(name)
      ) {
        next.verificationStatus = 'pending'
      }

      return next
    })

    setError('')
  }

  async function handleSubmit(submitEvent) {
    submitEvent.preventDefault()

    if (saving) return

    setError('')

    const status =
      submitEvent.nativeEvent.submitter?.value
      || 'draft'

    try {
      const data = Object.fromEntries(
        Object.entries(form).map(([key, value]) => [
          key,
          typeof value === 'string'
            ? value.trim()
            : value,
        ])
      )

      data.status = status

      if (!data.title || !data.organizer) {
        throw new Error(
          'Event title and official organizer are required.'
        )
      }

      if (
        !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(data.slug)
        || data.slug.length > 160
      ) {
        throw new Error('Enter a valid event URL slug.')
      }

      if (data.content.length > 100000) {
        throw new Error('Event description is too long.')
      }

      data.startAt = toEventISO(
        data.startAt,
        data.timezone
      )

      data.endAt = toEventISO(
        data.endAt,
        data.timezone
      )

      if (
        new Date(data.endAt).getTime()
        <= new Date(data.startAt).getTime()
      ) {
        throw new Error(
          'Event end time must be after start time.'
        )
      }

      if (
        data.sourceUrl
        && !isHttpsUrl(data.sourceUrl)
      ) {
        throw new Error(
          'Official source must be a valid HTTPS URL.'
        )
      }

      if (
        data.registrationUrl
        && !isHttpsUrl(data.registrationUrl)
      ) {
        throw new Error(
          'Registration must be a valid HTTPS URL.'
        )
      }

      if (!validImage(data.image)) {
        throw new Error(
          'Select a valid local image or HTTPS image URL.'
        )
      }

      if (data.format === 'online') {
        data.city = ''
        data.venue = ''
      }

      if (data.format === 'in-person') {
        data.onlinePlatform = ''
      }

      if (data.priceType !== 'paid') {
        data.priceDetails = ''
      }

      if (data.registrationDeadline) {
        if (
          data.registrationDeadline
          > form.startAt.slice(0, 10)
        ) {
          throw new Error(
            'Registration deadline cannot be after the event start date.'
          )
        }
      }

      if (status === 'published') {
        if (
          data.verificationStatus !== 'verified'
          || !isHttpsUrl(data.sourceUrl)
        ) {
          throw new Error(
            'Verify the official event announcement before publishing.'
          )
        }

        if (
          !data.excerpt
          || !getPlainText(data.content)
        ) {
          throw new Error(
            'Event summary and description are required.'
          )
        }

        if (
          data.format !== 'online'
          && (
            !data.country
            || data.country === 'Global'
            || !data.city
            || !data.venue
          )
        ) {
          throw new Error(
            'Enter the actual event country, city and venue.'
          )
        }

        if (
          data.format !== 'in-person'
          && !data.onlinePlatform
        ) {
          throw new Error(
            'Enter the official online event platform.'
          )
        }

        if (
          data.showImage
          && data.image
          && !data.imageAlt
        ) {
          throw new Error(
            'Featured image alternative text is required.'
          )
        }

        if (!window.confirm(
          'Publish this verified event in the CMS?'
        )) return
      }

      if (
        event?.status === 'published'
        && status === 'draft'
        && !window.confirm(
          'Move this published event back to draft?'
        )
      ) return

      if (
        status === 'cancelled'
        && !window.confirm(
          'Mark this event as cancelled? Confirm the cancellation with the official organizer first.'
        )
      ) return

      setSaving(true)

      await onSave(data)

    } catch (saveError) {
      setError(
        saveError.message || 'Unable to save event.'
      )
    } finally {
      setSaving(false)
    }
  }

  return (
    <section className="space-y-6">

      <title>
        {event ? 'Edit Event' : 'Create Event'} | Deaf Community Admin
      </title>

      <div className="flex flex-wrap items-center justify-between gap-4">

        <div>
          <div className="flex items-center gap-3">
            <FiCalendar
              size={28}
              className="text-violet-600"
            />

            <h1 className="text-2xl font-extrabold text-slate-900">
              {event ? 'Edit Event' : 'Create New Event'}
            </h1>
          </div>

          <p className="mt-2 text-sm text-slate-500">
            Share genuine Deaf community events worldwide.
          </p>
        </div>

        <button
          type="button"
          disabled={saving}
          onClick={onClose}
          className="flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm font-semibold"
        >
          <FiX />
          Close Editor
        </button>

      </div>

            {!showPreview && (
        <button
          type="button"
          disabled={saving}
          onClick={() => setShowPreview(true)}
          className="rounded-xl bg-violet-100 px-5 py-3 text-sm font-semibold text-violet-700"
        >
          Preview Event
        </button>
      )}

      {showPreview && (
        <EventPreview
          form={form}
          onClose={() => setShowPreview(false)}
        />
      )}

      <form hidden={showPreview} onSubmit={handleSubmit}>

        <fieldset
          disabled={saving}
          className="space-y-6"
        >

          <section className="space-y-5 rounded-2xl border border-slate-200 bg-white p-5">

            <h3 className="font-bold text-slate-900">
              Basic Event Information
            </h3>

            <label className="block space-y-2">
              <span className="text-sm font-semibold">
                Official Event Title
              </span>

              <input
                required
                maxLength={150}
                value={form.title}
                onChange={(e) =>
                  handleChange('title', e.target.value)
                }
                placeholder="Enter the actual event name"
                className={inputClass}
              />
            </label>

            <label className="block space-y-2">
              <span className="text-sm font-semibold">
                Event URL Slug
              </span>

              <input
                required
                readOnly={Boolean(event)}
                maxLength={160}
                value={form.slug}
                onChange={(e) =>
                  handleChange('slug', e.target.value)
                }
                className={`${inputClass} read-only:bg-slate-100`}
              />

              <span className="block break-all text-xs text-slate-500">
                /events/{form.slug || 'event-name'}
              </span>
            </label>

            <label className="block space-y-2">
              <span className="text-sm font-semibold">
                Event Category
              </span>

              <select
                value={form.category}
                onChange={(e) =>
                  handleChange('category', e.target.value)
                }
                className={inputClass}
              >
                {eventCategories.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
            </label>

          </section>

          <FeaturedImage category="events"
            form={form}
            onChange={handleChange}
          />

          <section className="space-y-5 rounded-2xl border border-slate-200 bg-white p-5">

            <h3 className="font-bold text-slate-900">
              Event Description
            </h3>

            <label className="block space-y-2">
              <span className="text-sm font-semibold">
                Short Event Summary
              </span>

              <textarea
                rows={4}
                maxLength={500}
                value={form.excerpt}
                onChange={(e) =>
                  handleChange('excerpt', e.target.value)
                }
                placeholder="Briefly explain the event in your own words..."
                className={inputClass}
              />

              <span className="block text-right text-xs text-slate-500">
                {form.excerpt.length}/500
              </span>
            </label>

            <div>
              <p className="mb-3 text-sm font-semibold">
                Complete Event Description
              </p>

              <RichTextEditor
                value={form.content}
                onChange={(value) =>
                  handleChange('content', value)
                }
              />
            </div>

            <p className="text-xs leading-relaxed text-slate-500">
              Use accurate information from the official
              announcement. Write an original summary and
              use event posters only when permitted.
            </p>

          </section>

          <EventSchedule
            form={form}
            onChange={handleChange}
          />

          <EventAccessibility
            form={form}
            onChange={handleChange}
          />

          <EventRegistration
            form={form}
            onChange={handleChange}
          />

          <section className="rounded-2xl border border-slate-200 bg-white p-5">

            <div className="flex items-center justify-between gap-4">

              <div className="flex items-center gap-3">

                <FiStar
                  size={24}
                  className="text-amber-500"
                />

                <div>
                  <h3 className="font-bold text-slate-900">
                    Featured Event
                  </h3>

                  <p className="mt-1 text-xs text-slate-500">
                    Highlight this event on the public website.
                  </p>
                </div>

              </div>

              <button
                type="button"
                role="switch"
                aria-label="Featured event"
                aria-checked={form.featured}
                onClick={() =>
                  handleChange('featured', !form.featured)
                }
                className={`relative h-7 w-12 shrink-0 rounded-full transition ${
                  form.featured
                    ? 'bg-violet-600'
                    : 'bg-slate-300'
                }`}
              >
                <span
                  className={`absolute top-1 h-5 w-5 rounded-full bg-white transition ${
                    form.featured
                      ? 'left-6'
                      : 'left-1'
                  }`}
                />
              </button>

            </div>

          </section>

          <SEOEditor
            form={form}
            onChange={handleChange}
            basePath="/events"
          />

          <EventVerification
            form={form}
            onChange={handleChange}
          />

          <div className="flex items-start gap-3 rounded-xl bg-violet-50 p-4">

            <FiShield
              size={22}
              className="shrink-0 text-violet-600"
            />

            <p className="text-xs leading-relaxed text-violet-800">
              Changing event details resets verification.
              Always review the original announcement again
              before publishing updated information.
            </p>

          </div>

          {error && (
            <p
              role="alert"
              className="rounded-xl bg-red-50 p-4 text-sm text-red-700"
            >
              {error}
            </p>
          )}

          <div className="flex flex-wrap items-center justify-end gap-3 rounded-2xl border border-slate-200 bg-white p-5">

            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-slate-300 px-5 py-3 text-sm font-semibold"
            >
              Close
            </button>

            {event && (
              <button
                type="submit"
                value="cancelled"
                className="rounded-xl border border-red-200 bg-red-50 px-5 py-3 text-sm font-semibold text-red-700"
              >
                Cancel Event
              </button>
            )}

            <button
              type="submit"
              value="draft"
              className="flex items-center gap-2 rounded-xl border border-slate-300 px-5 py-3 text-sm font-semibold"
            >
              <FiSave />
              {saving ? 'Saving...' : 'Save Draft'}
            </button>

            <button
              type="submit"
              value="published"
              disabled={
                saving
                || form.verificationStatus !== 'verified'
              }
              className="flex items-center gap-2 rounded-xl bg-violet-600 px-5 py-3 text-sm font-semibold text-white hover:bg-violet-700 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <FiSend />

              {saving
                ? 'Saving...'
                : event?.status === 'published'
                  ? 'Update Event'
                  : 'Publish Event'}
            </button>

          </div>

          <p className="text-right text-xs text-slate-500">
            Public website updates require CMS synchronization.
          </p>

        </fieldset>

      </form>

    </section>
  )
}


