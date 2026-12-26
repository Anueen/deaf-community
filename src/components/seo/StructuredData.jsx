import { siteConfig } from '../../data/siteConfig'
import { useCommunity } from '../../hooks/useCommunity'

function StructuredData({ blog = null }) {
  const { links } = useCommunity()
  const baseUrl = siteConfig.url.trim().replace(/\/+$/, '')

  if (!baseUrl) return null

  const organizationId = `${baseUrl}/#organization`

  const organization = {
    '@type': 'Organization',
    '@id': organizationId,
    name: siteConfig.name,
    url: baseUrl,
    description: siteConfig.description,
    sameAs: Object.values(links).filter(Boolean),
  }

  const website = {
    '@type': 'WebSite',
    '@id': `${baseUrl}/#website`,
    name: siteConfig.name,
    url: baseUrl,
    description: siteConfig.description,
    inLanguage: 'en',
    publisher: {
      '@id': organizationId,
    },
  }

  const graph = [organization, website]

  if (blog) {
    const articleUrl = `${baseUrl}/blog/${blog.slug}`

    graph.push({
      '@type': 'BlogPosting',
      '@id': `${articleUrl}#article`,
      headline: blog.title,
      description: blog.description,
      image: new URL(blog.image, `${baseUrl}/`).href,
      url: articleUrl,
      inLanguage: 'en',
      author: {
        '@type': 'Organization',
        name: blog.author,
      },
      publisher: {
        '@id': organizationId,
      },
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': articleUrl,
      },
    })
  }

  const data = {
    '@context': 'https://schema.org',
    '@graph': graph,
  }

  return (
    <script type="application/ld+json">
      {JSON.stringify(data).replace(/</g, '\\u003c')}
    </script>
  )
}

export default StructuredData
