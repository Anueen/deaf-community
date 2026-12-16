import {
  FiCheckCircle,
  FiInfo,
} from 'react-icons/fi'

const features = {
  interpreters: 'Sign Language Interpreters',
  captions: 'Live Captions',
  deafLed: 'Deaf-led Event',
  wheelchair: 'Wheelchair Accessible',
  visualAlerts: 'Visual Announcements',
  accessibleMaterials: 'Accessible Event Materials',
}

export default function EventAccessibility({ event }) {
  const accessibility = (event.accessibility || [])
    .map(item => features[item])
    .filter(Boolean)

  return (
    <section className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8">

      <h2 className="text-2xl font-bold text-slate-900">
        Accessibility
      </h2>

      <p className="mt-2 text-sm leading-relaxed text-slate-600">
        Accessibility information available for this event.
      </p>

      {accessibility.length > 0 ? (
        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          {accessibility.map(feature => (
            <div
              key={feature}
              className="flex items-center gap-3 rounded-xl bg-emerald-50 p-4 text-sm font-semibold text-emerald-800"
            >
              <FiCheckCircle
                aria-hidden="true"
                className="shrink-0 text-lg"
              />
              {feature}
            </div>
          ))}
        </div>
      ) : (
        <div className="mt-5 flex items-start gap-3 rounded-xl bg-slate-50 p-4 text-sm text-slate-600">
          <FiInfo className="mt-0.5 shrink-0" />
          Accessibility arrangements have not been confirmed.
          Please contact the event organizer.
        </div>
      )}

      {event.accessibilityNotes && (
        <p className="mt-5 whitespace-pre-line text-sm leading-relaxed text-slate-600">
          {event.accessibilityNotes}
        </p>
      )}

      <p className="mt-5 text-xs leading-relaxed text-slate-500">
        Unlisted accessibility features are not necessarily
        unavailable. Confirm arrangements with the organizer.
      </p>

    </section>
  )
}
