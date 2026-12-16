export const eventCategories = [
  'Community Meetup',
  'Deaf Conference',
  'Sign Language Workshop',
  'Education & Training',
  'Deaf Sports',
  'Webinar',
  'Deaf Culture Festival',
  'Deaf Awareness',
  'Career & Networking',
  'Other',
]

export const eventFormats = [
  'online',
  'in-person',
  'hybrid',
]

export const eventStatuses = [
  'draft',
  'published',
  'cancelled',
]

export const eventPriceTypes = [
  'free',
  'paid',
  'not-specified',
]

export const eventTimezones = [
  ...new Set([
    'UTC',
    ...(Intl.supportedValuesOf?.('timeZone') || [
      'Asia/Kolkata',
      'Asia/Tokyo',
      'Asia/Manila',
      'Europe/London',
      'America/New_York',
      'Australia/Sydney',
    ]),
    'Asia/Kolkata',
  ]),
].sort()

export const eventAccessibility = [
  {
    id: 'interpreters',
    label: 'Sign Language Interpreters',
  },
  {
    id: 'captions',
    label: 'Live Captions',
  },
  {
    id: 'deafLed',
    label: 'Deaf-led Event',
  },
  {
    id: 'wheelchair',
    label: 'Wheelchair Accessible',
  },
  {
    id: 'visualAlerts',
    label: 'Visual Announcements',
  },
  {
    id: 'accessibleMaterials',
    label: 'Accessible Event Materials',
  },
]

export {
  blogCountries as eventCountries,
  blogSignLanguages as eventSignLanguages,
} from './blogConfig'
