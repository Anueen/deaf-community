import { existsSync } from 'node:fs'
import { languages, regions } from '../src/data/languages.js'
import { languageDetails } from '../src/data/languageDetails.js'
import { learningResources } from '../src/data/learningResources.js'
import { blogs, blogCategories } from '../src/data/blogs.js'
import { blogContent } from '../src/data/blogContent.js'
import { communityLinks } from '../src/data/communityLinks.js'
import { siteConfig } from '../src/data/siteConfig.js'
import { team } from '../src/data/team.js'

let errors = 0
let warnings = 0

function check(condition, message) {
  if (condition) {
    console.log(`PASS: ${message}`)
  } else {
    console.error(`FAIL: ${message}`)
    errors++
  }
}

function warn(message) {
  console.warn(`WARNING: ${message}`)
  warnings++
}

function unique(items, key) {
  return new Set(items.map(item => item[key])).size === items.length
}

function validSlug(slug) {
  return /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)
}

function validUrl(value) {
  try {
    return new URL(value).protocol === 'https:'
  } catch {
    return false
  }
}

function imageExists(image) {
  if (typeof image !== 'string' || !image) {
    return false
  }

  if (image.startsWith('https://')) {
    return validUrl(image)
  }

  return (
    /^\/images\/[a-zA-Z0-9/_.-]+$/.test(image) &&
    !image.includes('..') &&
    existsSync(`public${image}`)
  )
}

console.log('\n--- LANGUAGE DATA ---')

check(unique(languages, 'id'), 'Unique language IDs')
check(unique(languages, 'slug'), 'Unique language slugs')

for (const language of languages) {
  check(validSlug(language.slug), `${language.code}: valid slug`)
  check(regions.includes(language.region), `${language.code}: valid region`)

  check(
    Boolean(languageDetails[language.slug]?.introduction &&
      languageDetails[language.slug]?.culture),
    `${language.code}: detail content exists`
  )

  const resources = learningResources[language.slug] || []
  if (resources.length === 0) warn(`${language.code}: no learning resources configured`)
  check(unique(resources, 'id'), `${language.code}: unique resource IDs`)

  for (const resource of resources) {
    check(validUrl(resource.url), `${resource.name}: HTTPS URL`)
  }
}

console.log('\n--- BLOG DATA ---')

check(unique(blogs, 'id'), 'Unique blog IDs')
check(unique(blogs, 'slug'), 'Unique blog slugs')

for (const blog of blogs) {
  check(
    validSlug(blog.slug),
    `${blog.title}: valid slug`
  )

  check(
    blogCategories.includes(blog.category),
    `${blog.title}: valid category`
  )

  const hasContent = blog.source === 'cms'
    ? typeof blog.content === 'string' &&
      Boolean(blog.content.trim())
    : Boolean(blogContent[blog.slug]?.length)

  check(
    hasContent,
    `${blog.title}: content exists`
  )

  if (blog.image) {
    check(
      imageExists(blog.image),
      `${blog.title}: valid image`
    )

    check(
      Boolean(blog.imageAlt?.trim()),
      `${blog.title}: image alt text`
    )
  }
}

if (!blogs.some(blog => blog.featured)) {
  warn('No featured blog configured')
}

console.log('\n--- TEAM DATA ---')

check(unique(team, 'id'), 'Unique team IDs')

for (const member of team) {
  if (!member.name?.trim() || member.name.trim().toLowerCase() === 'member name') {
    warn(`Placeholder team member: ${member.role}`)
    continue
  }

  if (member.image) {
    check(imageExists(member.image), `${member.name}: profile image exists`)
  }
}

console.log('\n--- COMMUNITY LINKS ---')

for (const [platform, url] of Object.entries(communityLinks)) {
  if (!url) {
    warn(`${platform}: invitation not configured`)
  } else {
    check(validUrl(url), `${platform}: HTTPS invitation`)
  }
}

console.log('\n--- SITE CONFIGURATION ---')

if (siteConfig.image) check(imageExists(siteConfig.image), 'Default SEO image is valid')

if (!siteConfig.url) {
  warn('Production website URL not configured')
} else {
  check(validUrl(siteConfig.url), 'Production URL uses HTTPS')
}

console.log('\n--- VALIDATION SUMMARY ---')
console.log(`Errors: ${errors}`)
console.log(`Warnings: ${warnings}`)

if (errors > 0) {
  process.exitCode = 1
} else {
  console.log('DATA VALIDATION PASSED')
}
