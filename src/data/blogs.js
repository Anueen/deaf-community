import { cmsBlogs } from './cmsBlogs.js'


const staticBlogs = [
  {
    id: 1,
    slug: 'understanding-deaf-culture',
    title: 'Understanding Deaf culture',
    category: 'Deaf Culture',
    image: '/images/blog/deaf-culture.webp',
    imageAlt: 'Community members communicating in sign language',
    description:
      'Discover the identity, experiences and connections that bring Deaf communities together.',
    author: 'Deaf Community Team',
    featured: true,
  },
  {
    id: 2,
    slug: 'your-first-steps-into-signing',
    title: 'Your first steps into signing',
    category: 'Sign Language',
    image: '/images/blog/learn-sign-language.webp',
    imageAlt: 'People learning sign language together',
    description:
      'Explore practical ways to begin your sign language learning journey with confidence.',
    author: 'Deaf Community Team',
    featured: false,
  },
  {
    id: 3,
    slug: 'connecting-beyond-borders',
    title: 'Connecting beyond borders',
    category: 'Community',
    image: '/images/blog/global-community.webp',
    imageAlt: 'Members of a diverse global community',
    description:
      'Discover how global Deaf communities build friendships and meaningful connections.',
    author: 'Deaf Community Team',
    featured: false,
  },
]



const publishedCmsBlogs = cmsBlogs
  .filter(blog => blog.status === 'published')
  .map(blog => ({
    ...blog,
    id: `cms-${blog.slug}`,
    description: blog.excerpt,
    image: blog.showImage ? blog.image : '',
    imageAlt: blog.showImage ? blog.imageAlt : '',
    source: 'cms',
  }))
  .sort((a, b) =>
    Date.parse(b.createdAt) - Date.parse(a.createdAt)
  )

const cmsSlugs = new Set(
  publishedCmsBlogs.map(blog => blog.slug)
)

export const blogs = [
  ...publishedCmsBlogs,
  ...staticBlogs.filter(blog => !cmsSlugs.has(blog.slug)),
]

export const blogCategories = [
  'All',
  ...new Set([
    'Deaf Culture',
    'Sign Language',
    'Community',
    'Accessibility',
    ...blogs.map(blog => blog.category),
  ]),
]