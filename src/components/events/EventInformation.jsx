import {
  FiCalendar,
  FiClock,
  FiMapPin,
  FiGlobe,
  FiUsers,
} from 'react-icons/fi'

import {
  formatEventDate,
  getFormatLabel,
} from '../../utils/eventUtils'

function InfoItem({ icon: Icon, label, children }) {
  return (
    <div className="flex items-start gap-4 rounded-2xl border border-slate-200 bg-white p-5">
      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-violet-50 text-xl text-violet-600">
        <Icon aria-hidden="true" />
      </div>

      <div className="min-w-0">
        <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
          {label}
        </p>

        <div className="mt-2 break-words text-sm font-semibold leading-relaxed text-slate-900">
          {children}
        </div>
      </div>
    </div>
  )
}

export default function EventInformation({ event }) {
  return (
    <section aria-label="Event information">
      <div className="grid gap-4 sm:grid-cols-2">

        <InfoItem icon={FiCalendar} label="Start Date">
          <time dateTime={event.startAt}>
            {formatEventDate(event.startAt, event.timezone)}
          </time>
        </InfoItem>

        <InfoItem icon={FiClock} label="End Date">
          <time dateTime={event.endAt}>
            {formatEventDate(event.endAt, event.timezone)}
          </time>
        </InfoItem>

        <InfoItem icon={FiGlobe} label="Timezone">
          {event.timezone}
        </InfoItem>

        <InfoItem icon={FiUsers} label="Event Format">
          {getFormatLabel(event.format)}
        </InfoItem>

        {event.format !== 'online' && (
          <InfoItem icon={FiMapPin} label="Venue">
            <p>{event.venue || 'Not confirmed'}</p>
            <p className="mt-1 font-normal text-slate-600">
              {[event.city, event.country]
                .filter(Boolean)
                .join(', ')}
            </p>
          </InfoItem>
        )}

        {event.format !== 'in-person' && (
          <InfoItem icon={FiGlobe} label="Online Platform">
            {event.onlinePlatform || 'Not confirmed'}
          </InfoItem>
        )}

        <InfoItem icon={FiUsers} label="Sign Language">
          {event.signLanguage || 'Not confirmed'}
        </InfoItem>

      </div>
    </section>
  )
}
