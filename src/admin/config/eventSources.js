export const eventSources = [
  {
    id: 'wfd',
    name: 'World Federation of the Deaf',
    country: 'Global',
    website: 'https://wfdeaf.org/',
    category: 'International Organization',
  },
  {
    id: 'deaflympics',
    name: 'Deaflympics',
    country: 'Global',
    website: 'https://www.deaflympics.com/',
    category: 'Deaf Sports',
  },
  {
    id: 'nad-india',
    name: 'National Association of the Deaf',
    country: 'India',
    website: 'https://nadindia.org/',
    category: 'National Organization',
  },
  {
    id: 'is lr tc'.replaceAll(' ', ''),
    name: 'Indian Sign Language Research and Training Centre',
    country: 'India',
    website: 'https://islrtc.nic.in/',
    category: 'Sign Language Education',
  },
  {
    id: 'nad-usa',
    name: 'National Association of the Deaf',
    country: 'United States',
    website: 'https://www.nad.org/',
    category: 'National Organization',
  },
  {
    id: 'bda',
    name: 'British Deaf Association',
    country: 'United Kingdom',
    website: 'https://bda.org.uk/',
    category: 'National Organization',
  },
  {
    id: 'deaf-australia',
    name: 'Deaf Australia',
    country: 'Australia',
    website: 'https://deafaustralia.org.au/',
    category: 'National Organization',
  },
]

export const eventOwnershipTypes = [
  {
    value: 'external',
    label: 'External Organization Event',
  },
  {
    value: 'community',
    label: 'Our Deaf Community Event',
  },
]

export const eventVerificationStatuses = [
  {
    value: 'pending',
    label: 'Pending Verification',
  },
  {
    value: 'verified',
    label: 'Admin Verified',
  },
  {
    value: 'rejected',
    label: 'Rejected',
  },
]
