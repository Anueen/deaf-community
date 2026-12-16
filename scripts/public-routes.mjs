import { languages } from '../src/data/languages.js'
import { blogs } from '../src/data/blogs.js'
import { events } from '../src/data/events.js'

import {
  getPublicEvents,
} from '../src/utils/eventUtils.js'

const publishedEvents = getPublicEvents(events)

export const publicRoutes = [...new Set([
  '/',
  '/explore',
  '/events',
  '/blog',
  '/about',

  ...languages.map(
    language => `/explore/${language.slug}`
  ),

  ...blogs.map(
    blog => `/blog/${blog.slug}`
  ),

  ...publishedEvents.map(
    event => `/events/${event.slug}`
  ),
])]
