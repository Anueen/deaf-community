import {
  FiShield,
  FiGlobe,
  FiExternalLink,
  FiCheckCircle,
  FiAlertCircle,
} from 'react-icons/fi'

import {
  eventSources,
  eventOwnershipTypes,
} from '../../config/eventSources'

const inputClass =
  'w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm outline-none focus:border-violet-600'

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

export default function EventVerification({ form, onChange }) {
  const verified = form.verificationStatus === 'verified'

  const canVerify =
    Boolean(form.organizer.trim()) &&
    isHttpsUrl(form.sourceUrl)

  function updateSource(name, value) {
    onChange(name, value)
    onChange('verificationStatus', 'pending')
  }

  function handleVerification() {
    if (verified) {
      onChange('verificationStatus', 'pending')
      return
    }

    if (!canVerify) return

    const confirmed = window.confirm(
      'Have you checked the original announcement, organizer, event dates, venue, accessibility and registration information?'
    )

    if (confirmed) {
      onChange('verificationStatus', 'verified')
    }
  }

  return (
    <section className="space-y-5 rounded-2xl border border-slate-200 bg-white p-5">

      <div className="flex items-center gap-3">

        <div className="rounded-xl bg-violet-100 p-3 text-violet-700">
          <FiShield size={24} />
        </div>

        <div>
          <h3 className="font-bold text-slate-900">
            Event Source & Verification
          </h3>

          <p className="mt-1 text-xs text-slate-500">
            Publish genuine events from trusted organizers.
          </p>
        </div>

      </div>

      <div>
        <label htmlFor="event-ownership" className="mb-2 block text-sm font-semibold">
          Event Ownership
        </label>

        <select
          id="event-ownership"
          value={form.ownership}
          onChange={(event) =>
            updateSource('ownership', event.target.value)
          }
          className={inputClass}
        >
          {eventOwnershipTypes.map((item) => (
            <option key={item.value} value={item.value}>
              {item.label}
            </option>
          ))}
        </select>
      </div>

      <div className="space-y-3 rounded-xl bg-slate-50 p-4">

        <div className="flex items-center gap-2 text-sm font-semibold">
          <FiGlobe className="text-violet-600" />
          Discover Events From Organizations
        </div>

        {eventSources.map((source) => (
          <a
            key={source.id}
            href={source.website}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-3 hover:border-violet-400"
          >
            <div>
              <p className="text-sm font-semibold text-slate-800">
                {source.name}
              </p>

              <p className="mt-1 text-xs text-slate-500">
                {source.country} - {source.category}
              </p>
            </div>

            <FiExternalLink className="shrink-0 text-violet-600" />
          </a>
        ))}

      </div>

      <div>
        <label htmlFor="event-organizer" className="mb-2 block text-sm font-semibold">
          Official Organizer
        </label>

        <input
          id="event-organizer"
          value={form.organizer}
          maxLength={150}
          required
          placeholder="Enter the actual event organizer"
          onChange={(event) =>
            updateSource('organizer', event.target.value)
          }
          className={inputClass}
        />
      </div>

      <div>
        <label htmlFor="event-source-url" className="mb-2 block text-sm font-semibold">
          Original Event Announcement URL
        </label>

        <input
          id="event-source-url"
          type="url"
          value={form.sourceUrl}
          maxLength={2048}
          placeholder="https://organizer.org/event-announcement"
          onChange={(event) =>
            updateSource('sourceUrl', event.target.value)
          }
          className={inputClass}
        />

        <p className="mt-2 text-xs text-slate-500">
          Use the actual event announcement, not just an organization homepage.
        </p>

        {isHttpsUrl(form.sourceUrl) && (
          <a
            href={form.sourceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-violet-700"
          >
            Open Original Source
            <FiExternalLink />
          </a>
        )}
      </div>

      <div>
        <label htmlFor="event-registration-deadline" className="mb-2 block text-sm font-semibold">
          Registration Deadline
        </label>

        <input
          id="event-registration-deadline"
          type="date"
          value={form.registrationDeadline}
          onChange={(event) =>
            updateSource('registrationDeadline', event.target.value)
          }
          className={inputClass}
        />

        <p className="mt-2 text-xs text-slate-500">
          Optional. Date in the event's local timezone.
        </p>
      </div>

      <div className={`space-y-3 rounded-xl border p-4 ${
        verified
          ? 'border-emerald-200 bg-emerald-50'
          : 'border-amber-200 bg-amber-50'
      }`}>

        <div className="flex items-center gap-2">

          {verified ? (
            <FiCheckCircle size={22} className="text-emerald-600" />
          ) : (
            <FiAlertCircle size={22} className="text-amber-600" />
          )}

          <p className="text-sm font-bold">
            {verified
              ? 'Admin Verified'
              : 'Pending Verification'}
          </p>

        </div>

        <p className="text-xs leading-relaxed text-slate-600">
          {verified
            ? 'An admin has confirmed the event information against its original source.'
            : 'Check the official event announcement before publishing.'}
        </p>

        <button
          type="button"
          disabled={!canVerify && !verified}
          onClick={handleVerification}
          className={`rounded-xl px-4 py-3 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:opacity-40 ${
            verified ? 'bg-slate-600' : 'bg-emerald-600'
          }`}
        >
          {verified
            ? 'Reset Verification'
            : 'Mark as Verified'}
        </button>

      </div>

    </section>
  )
}
