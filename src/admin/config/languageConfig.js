export const languageRegions = [
  'Asia',
  'Europe',
  'North America',
  'South America',
  'Africa',
  'Oceania',
  'Multiple Regions',
]

export const languageStatuses = [
  'draft',
  'published',
]

export const languageColors = [
  {
    name: 'Violet',
    value: 'bg-violet-100 text-violet-700',
  },
  {
    name: 'Orange',
    value: 'bg-orange-100 text-orange-700',
  },
  {
    name: 'Blue',
    value: 'bg-blue-100 text-blue-700',
  },
  {
    name: 'Pink',
    value: 'bg-pink-100 text-pink-700',
  },
  {
    name: 'Green',
    value: 'bg-green-100 text-green-700',
  },
  {
    name: 'Amber',
    value: 'bg-amber-100 text-amber-700',
  },
  {
    name: 'Teal',
    value: 'bg-teal-100 text-teal-700',
  },
  {
    name: 'Rose',
    value: 'bg-rose-100 text-rose-700',
  },
]

const displayNames = new Intl.DisplayNames(
  ['en'],
  {
    type: 'region',
    fallback: 'none',
  }
)

const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'

export const languageCountries = []

for (const first of letters) {
  for (const second of letters) {
    const code = `${first}${second}`
    const name = displayNames.of(code)

    if (
      name &&
      name !== 'Unknown Region' &&
      name !== code
    ) {
      languageCountries.push({
        name,
        code: code.toLowerCase(),
      })
    }
  }
}

languageCountries.sort(
  (a, b) => a.name.localeCompare(b.name)
)
