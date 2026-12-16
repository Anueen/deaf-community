export const communityPlatforms = [
  {
    id: 'discord',
    name: 'Discord',
    description: 'Main Deaf Community platform',
    placeholder: 'https://discord.gg/your-invite',
    color: '#5865F2',
    primary: true,
    hosts: ['discord.gg', 'discord.com'],
  },
  {
    id: 'telegram',
    name: 'Telegram',
    description: 'Community announcements and groups',
    placeholder: 'https://t.me/your-community',
    color: '#229ED9',
    primary: false,
    hosts: ['t.me'],
  },
  {
    id: 'whatsapp',
    name: 'WhatsApp',
    description: 'Official community group',
    placeholder: 'https://chat.whatsapp.com/your-invite',
    color: '#25D366',
    primary: false,
    hosts: [
      'chat.whatsapp.com',
      'whatsapp.com',
      'www.whatsapp.com',
    ],
  },
  {
    id: 'instagram',
    name: 'Instagram',
    description: 'Community photos and updates',
    placeholder: 'https://www.instagram.com/your-community/',
    color: '#E1306C',
    primary: false,
    hosts: ['instagram.com', 'www.instagram.com'],
  },
  {
    id: 'youtube',
    name: 'YouTube',
    description: 'Videos and sign language content',
    placeholder: 'https://www.youtube.com/@your-community',
    color: '#FF0000',
    primary: false,
    hosts: ['youtube.com', 'www.youtube.com'],
  },
  {
    id: 'facebook',
    name: 'Facebook',
    description: 'Official community social page',
    placeholder: 'https://www.facebook.com/your-community',
    color: '#1877F2',
    primary: false,
    hosts: ['facebook.com', 'www.facebook.com'],
  },
]

export const emptyCommunityLinks = Object.fromEntries(
  communityPlatforms.map(platform => [
    platform.id,
    {
      url: '',
      enabled: false,
    },
  ])
)

export function validateCommunityUrl(platformId, value) {

  const platform = communityPlatforms.find(
    item => item.id === platformId
  )

  if (!platform) {
    throw new Error('Unknown community platform.')
  }

  if (typeof value !== 'string') {
    throw new Error(`${platform.name}: invalid URL.`)
  }

  const text = value.trim()

  if (!text) return ''

  if (text.length > 2048 || /\s/.test(text)) {
    throw new Error(`${platform.name}: invalid URL length or format.`)
  }

  let url

  try {
    url = new URL(text)
  } catch {
    throw new Error(`${platform.name}: enter a valid URL.`)
  }

  if (
    url.protocol !== 'https:' ||
    url.username ||
    url.password ||
    url.port
  ) {
    throw new Error(
      `${platform.name}: a safe HTTPS URL is required.`
    )
  }

  if (!platform.hosts.includes(url.hostname)) {
    throw new Error(
      `${platform.name}: use an official platform domain.`
    )
  }

  if (url.pathname === '/') {
    throw new Error(
      `${platform.name}: enter a community-specific link.`
    )
  }

  if (platformId === 'discord') {

    const validInvite =
      url.hostname === 'discord.gg'
        ? /^\/[a-zA-Z0-9_-]+\/?$/.test(url.pathname)
        : /^\/invite\/[a-zA-Z0-9_-]+\/?$/.test(url.pathname)

    if (!validInvite) {
      throw new Error('Discord: enter a valid invite link.')
    }
  }

  if (platformId === 'whatsapp') {

    const validGroup =
      url.hostname === 'chat.whatsapp.com' &&
      /^\/[a-zA-Z0-9_-]+\/?$/.test(url.pathname)

    const validChannel =
      ['whatsapp.com', 'www.whatsapp.com']
        .includes(url.hostname) &&
      /^\/channel\/[a-zA-Z0-9_-]+\/?$/.test(url.pathname)

    if (!validGroup && !validChannel) {
      throw new Error(
        'WhatsApp: enter a group or channel invitation.'
      )
    }
  }

  return url.href
}
