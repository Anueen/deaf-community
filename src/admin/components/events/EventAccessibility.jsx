import { FiCheckCircle } from 'react-icons/fi'

import {
  eventAccessibility,
  eventSignLanguages,
} from '../../config/eventConfig'

export default function EventAccessibility({ form, onChange }) {
  function toggleFeature(id) {
    const selected = form.accessibility.includes(id)

    onChange(
      'accessibility',
      selected
        ? form.accessibility.filter((item) => item !== id)
        : [...form.accessibility, id]
    )
  }

  const languages = [...new Set([
    'Not confirmed',
    'Multiple Sign Languages',
    ...eventSignLanguages.filter(
      (language) => language !== 'All Sign Languages'
    ),
  ])]

  return (
    <section className="space-y-5 rounded-2xl border border-slate-200 bg-white p-5">

      <div className="flex items-center gap-3">
        <FiCheckCircle size={25} className="text-violet-600" />

        <div>
          <h3 className="font-bold text-slate-900">
            Event Accessibility
          </h3>

          <p className="mt-1 text-xs text-slate-500">
            Select only accessibility features confirmed by the organizer.
          </p>
        </div>
      </div>

      <label className="block space-y-2">
        <span className="text-sm font-semibold">
          Event Sign Language
        </span>

        <select
          value={form.signLanguage}
          onChange={(event) =>
            onChange('signLanguage', event.target.value)
          }
          className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm"
        >
          {languages.map((language) => (
            <option key={language} value={language}>
              {language}
            </option>
          ))}
        </select>
      </label>

      <div className="grid gap-3 sm:grid-cols-2">

        {eventAccessibility.map((item) => (
          <label
            key={item.id}
            className={`flex cursor-pointer items-center gap-3 rounded-xl border p-4 ${
              form.accessibility.includes(item.id)
                ? 'border-violet-500 bg-violet-50'
                : 'border-slate-200'
            }`}
          >
            <input
              type="checkbox"
              checked={form.accessibility.includes(item.id)}
              onChange={() => toggleFeature(item.id)}
              className="h-5 w-5 accent-violet-600"
            />

            <span className="text-sm font-medium">
              {item.label}
            </span>
          </label>
        ))}

      </div>

      <label className="block space-y-2">
        <span className="text-sm font-semibold">
          Additional Accessibility Information
        </span>

        <textarea
          rows={4}
          maxLength={1000}
          value={form.accessibilityNotes}
          onChange={(event) =>
            onChange('accessibilityNotes', event.target.value)
          }
          placeholder="Confirmed interpreter details, caption languages, accessibility contact..."
          className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm"
        />
      </label>

      <div className="rounded-xl bg-amber-50 p-4 text-xs leading-relaxed text-amber-800">
        Unselected features mean not confirmed.
        They do not necessarily mean the event is inaccessible.
        Visitors should contact the official organizer for clarification.
      </div>

    </section>
  )
}
