import { FiCalendar, FiMapPin } from 'react-icons/fi'

import {
  eventCountries,
  eventTimezones,
} from '../../config/eventConfig'

const inputClass =
  'w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm outline-none focus:border-violet-600'

export default function EventSchedule({ form, onChange }) {
  return (
    <section className="space-y-5 rounded-2xl border border-slate-200 bg-white p-5">

      <div className="flex items-center gap-3">
        <FiCalendar size={25} className="text-violet-600" />
        <h3 className="font-bold text-slate-900">
          Event Schedule & Location
        </h3>
      </div>

      <div>
        <label className="mb-2 block text-sm font-semibold">
          Event Format
        </label>

        <div className="grid gap-3 sm:grid-cols-3">
          {[
            ['in-person', 'In Person'],
            ['online', 'Online'],
            ['hybrid', 'Hybrid'],
          ].map(([value, label]) => (
            <button
              key={value}
              type="button"
              aria-pressed={form.format === value}
              onClick={() => onChange('format', value)}
              className={`rounded-xl border p-4 text-sm font-semibold ${
                form.format === value
                  ? 'border-violet-600 bg-violet-50 text-violet-700'
                  : 'border-slate-200 text-slate-600'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <label className="block space-y-2">
        <span className="text-sm font-semibold">
          Event Timezone
        </span>

        <select
          value={form.timezone}
          onChange={(event) =>
            onChange('timezone', event.target.value)
          }
          className={inputClass}
        >
          {eventTimezones.map((zone) => (
            <option key={zone} value={zone}>
              {zone}
            </option>
          ))}
        </select>

        <span className="block text-xs text-slate-500">
          Use the timezone of the actual event location.
        </span>
      </label>

      <div className="grid gap-4 sm:grid-cols-2">

        <label className="block space-y-2">
          <span className="text-sm font-semibold">
            Start Date & Time
          </span>

          <input
            type="datetime-local"
            required
            value={form.startAt}
            onChange={(event) =>
              onChange('startAt', event.target.value)
            }
            className={inputClass}
          />
        </label>

        <label className="block space-y-2">
          <span className="text-sm font-semibold">
            End Date & Time
          </span>

          <input
            type="datetime-local"
            required
            value={form.endAt}
            onChange={(event) =>
              onChange('endAt', event.target.value)
            }
            className={inputClass}
          />
        </label>

      </div>

      <div className="flex items-center gap-2 border-t border-slate-200 pt-5">
        <FiMapPin className="text-violet-600" />
        <h4 className="text-sm font-bold">
          Event Location
        </h4>
      </div>

      <label className="block space-y-2">
        <span className="text-sm font-semibold">Country</span>

        <select
          value={form.country}
          onChange={(event) =>
            onChange('country', event.target.value)
          }
          className={inputClass}
        >
          {[...new Set(eventCountries)].map((country) => (
            <option key={country} value={country}>
              {country}
            </option>
          ))}
        </select>
      </label>

      {form.format !== 'online' && (
        <>
          <label className="block space-y-2">
            <span className="text-sm font-semibold">City</span>

            <input
              value={form.city}
              maxLength={100}
              onChange={(event) =>
                onChange('city', event.target.value)
              }
              placeholder="Enter the actual event city"
              className={inputClass}
            />
          </label>

          <label className="block space-y-2">
            <span className="text-sm font-semibold">
              Venue & Address
            </span>

            <textarea
              rows={3}
              value={form.venue}
              maxLength={500}
              onChange={(event) =>
                onChange('venue', event.target.value)
              }
              placeholder="Official venue name and address"
              className={inputClass}
            />
          </label>
        </>
      )}

      {form.format !== 'in-person' && (
        <label className="block space-y-2">
          <span className="text-sm font-semibold">
            Online Platform
          </span>

          <input
            value={form.onlinePlatform}
            maxLength={100}
            onChange={(event) =>
              onChange('onlinePlatform', event.target.value)
            }
            placeholder="Zoom, Discord, Google Meet..."
            className={inputClass}
          />
        </label>
      )}

    </section>
  )
}
