import { languageCountries } from './languageConfig'

export const teamCountries = languageCountries

export const teamRoles = [
  'Founder',
  'Co-Founder',
  'Community Manager',
  'Administrator',
  'Moderator',
  'Developer',
  'Designer',
  'Content Creator',
  'Sign Language Educator',
  'Volunteer',
  'Team Member',
]

export const teamStatuses = [
  'draft',
  'published',
]

export const teamSocialPlatforms = [
  'website',
  'instagram',
  'linkedin',
  'youtube',
]

export const emptyTeamMember = {
  name: '',
  role: 'Team Member',
  country: 'India',
  flag: 'in',
  image: '',
  description: '',
  signLanguage: '',
  website: '',
  instagram: '',
  linkedin: '',
  youtube: '',
  displayOrder: 0,
  featured: false,
  consent: false,
  status: 'draft',
}
