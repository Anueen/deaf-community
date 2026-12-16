import {
  FiExternalLink,
  FiShield,
  FiCalendar,
  FiInfo,
} from 'react-icons/fi'

import {
  getSafeUrl,
  getPriceLabel,
  getEventPhase,
} from '../../utils/eventUtils'

function getLocalDate(now, timezone) {
  try {
    const parts = new Intl.DateTimeFormat('en-GB', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      timeZone: timezone,
    }).formatToParts(new Date(now))

    const get = type =>
      parts.find(part => part.type === type)?.value

    return `${get('year')}-${get('month')}-${get('day')}`
  } catch {
    return ''
  }
}

export default function EventRegistration({ event, now }) {
  const registrationUrl = getSafeUrl(event.registrationUrl)
  const sourceUrl = getSafeUrl(event.sourceUrl)

  const phase = now === null
    ? 'unknown'
    : getEventPhase(event, now)

  const localDate = now === null
    ? ''
    : getLocalDate(now, event.timezone)

  const deadlinePassed = Boolean(
    localDate &&
    event.registrationDeadline &&
    localDate > event.registrationDeadline
  )

  const registrationClosed =
    phase === 'past' ||
    event.status === 'cancelled' ||
    deadlinePassed

  return (
    <aside className="rounded-3xl border border-slate-200 bg-white p-6">

      <h2 className="text-xl font-bold text-slate-900">
        Event Registration
      </h2>

      <p className="mt-4 text-xs font-semibold uppercase tracking-wide text-slate-500">
        Event Price
      </p>

      <p className="mt-2 text-2xl font-extrabold text-violet-700">
        {getPriceLabel(event)}
      </p>

      {event.registrationDeadline && (
        <div className="mt-5 flex items-start gap-3 rounded-xl bg-slate-50 p-4">
          <FiCalendar className="mt-1 shrink-0 text-violet-600" />

          <div>
            <p className="text-xs font-semibold text-slate-500">
              Registration Deadline
            </p>
            <p className="mt-1 text-sm font-bold text-slate-900">
              {event.registrationDeadline}
            </p>
            <p className="mt-1 text-xs text-slate-500">
              Event local date
            </p>
          </div>
        </div>
      )}

      {registrationClosed ? (
        <div className="mt-6 rounded-xl bg-slate-100 p-4 text-center text-sm font-semibold text-slate-600">
          Registration Closed
        </div>
      ) : registrationUrl ? (
        <a
          href={registrationUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 flex items-center justify-center gap-3 rounded-xl bg-violet-600 px-5 py-4 text-sm font-bold text-white transition-colors hover:bg-violet-700"
        >
          Official Registration
          <FiExternalLink aria-hidden="true" />
        </a>
      ) : (
        <div className="mt-6 flex items-start gap-3 rounded-xl bg-slate-50 p-4 text-sm text-slate-600">
          <FiInfo className="mt-0.5 shrink-0" />
          Registration link not provided. Please check
          the official event source.
        </div>
      )}

      {sourceUrl && (
        <a
          href={sourceUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-3 flex items-center justify-center gap-2 rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold text-violet-700 hover:bg-violet-50"
        >
          View Official Source
          <FiExternalLink aria-hidden="true" />
        </a>
      )}

      <div className="mt-6 flex items-start gap-3 border-t border-slate-100 pt-5">
        <FiShield className="mt-0.5 shrink-0 text-emerald-600" />

        <p className="text-xs leading-relaxed text-slate-500">
          Registration and payments are handled by the
          event organizer. Deaf Community does not collect
          registration fees or payment information.
        </p>
      </div>

    </aside>
  )
}
