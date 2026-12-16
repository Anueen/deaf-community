import { FiExternalLink } from 'react-icons/fi'

const inputClass =
  'w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm outline-none focus:border-violet-600'

export default function EventRegistration({ form, onChange }) {
  return (
    <section className="space-y-5 rounded-2xl border border-slate-200 bg-white p-5">

      <h3 className="font-bold text-slate-900">
        Registration & Tickets
      </h3>

      <div className="grid gap-3 sm:grid-cols-3">

        {[
          ['free', 'Free Event'],
          ['paid', 'Paid Event'],
          ['not-specified', 'Not Confirmed'],
        ].map(([value, label]) => (
          <button
            key={value}
            type="button"
            aria-pressed={form.priceType === value}
            onClick={() => onChange('priceType', value)}
            className={`rounded-xl border p-4 text-sm font-semibold ${
              form.priceType === value
                ? 'border-violet-600 bg-violet-50 text-violet-700'
                : 'border-slate-200 text-slate-600'
            }`}
          >
            {label}
          </button>
        ))}

      </div>

      {form.priceType === 'paid' && (
        <label className="block space-y-2">
          <span className="text-sm font-semibold">
            Official Ticket Price
          </span>

          <input
            value={form.priceDetails}
            maxLength={200}
            onChange={(event) =>
              onChange('priceDetails', event.target.value)
            }
            placeholder="Enter official price and currency"
            className={inputClass}
          />
        </label>
      )}

      <label className="block space-y-2">
        <span className="text-sm font-semibold">
          Official Registration URL
        </span>

        <input
          type="url"
          value={form.registrationUrl}
          maxLength={2048}
          onChange={(event) =>
            onChange('registrationUrl', event.target.value)
          }
          placeholder="https://organizer.org/register"
          className={inputClass}
        />

        <span className="block text-xs text-slate-500">
          Leave empty if registration information is unavailable.
        </span>
      </label>

      <div className="flex items-start gap-3 rounded-xl bg-violet-50 p-4">

        <FiExternalLink
          size={20}
          className="shrink-0 text-violet-600"
        />

        <p className="text-xs leading-relaxed text-violet-800">
          Deaf Community lists event information only.
          Registration, ticket purchases and payments are handled
          directly by the official event organizer.
        </p>

      </div>

    </section>
  )
}
