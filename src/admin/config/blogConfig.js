export const blogCategories = [
  'Deaf Culture',
  'Global Deaf News',
  'Sign Language Learning',
  'Education & Careers',
  'Accessibility & Technology',
  'Deaf Rights',
  'Real Life Stories',
  'Health & Wellbeing',
  'Community & Events',
  'Community',
]

export const blogCountries = [
  'Global',
  ...Array.from({ length: 676 }, (_, index) =>
    String.fromCharCode(
      65 + Math.floor(index / 26),
      65 + index % 26
    )
  ).filter((code) => {
    const name = new Intl.DisplayNames(['en'], {
      type: 'region',
      fallback: 'none',
    }).of(code)

    return name && name !== 'Unknown Region'
  }).map((code) =>
    new Intl.DisplayNames(['en'], {
      type: 'region',
    }).of(code)
  ).sort((a, b) => a.localeCompare(b)),
  'Other',
]

export const blogSignLanguages = [
  'All Sign Languages',
  'American Sign Language (ASL)',
  'Indian Sign Language (ISL)',
  'Filipino Sign Language (FSL)',
  'Japanese Sign Language (JSL)',
  'British Sign Language (BSL)',
  'Australian Sign Language (Auslan)',
  'French Sign Language (LSF)',
  'German Sign Language (DGS)',
  'International Sign',
  'Other',
]
