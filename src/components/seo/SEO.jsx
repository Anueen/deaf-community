
import { siteConfig } from '../../data/siteConfig'

function SEO({
  title,
  description = siteConfig.description,
  path = '/',
  image = siteConfig.image,
  type = 'website',
  noindex = false,
}) {
  const pageTitle = title
    ? `${title} | ${siteConfig.name}`
    : siteConfig.title

  const baseUrl = siteConfig.url.trim().replace(/\/+$/, '')

  const canonicalUrl = baseUrl
    ? new URL(path, `${baseUrl}/`).href
    : ''

  const imageUrl = baseUrl
    ? new URL(image, `${baseUrl}/`).href
    : ''

  return (
    <>
      {/* Basic SEO */}
      <title>{pageTitle}</title>

      <meta
        name="description"
        content={description}
      />

      <meta
        name="robots"
        content={
          (noindex || !baseUrl)
            ? 'noindex, follow'
            : 'index, follow'
        }
      />

      {/* Canonical URL */}
      {canonicalUrl && !noindex && (
        <link
          rel="canonical"
          href={canonicalUrl}
        />
      )}

      {/* Open Graph */}
      <meta property="og:type" content={type} />

      <meta
        property="og:site_name"
        content={siteConfig.name}
      />

      <meta
        property="og:title"
        content={pageTitle}
      />

      <meta
        property="og:description"
        content={description}
      />

      <meta
        property="og:locale"
        content={siteConfig.locale}
      />

      {canonicalUrl && !noindex && (
        <meta
          property="og:url"
          content={canonicalUrl}
        />
      )}

      {imageUrl && (
        <meta
          property="og:image"
          content={imageUrl}
        />
      )}

      {/* Twitter / X */}
      <meta
        name="twitter:card"
        content="summary_large_image"
      />

      <meta
        name="twitter:title"
        content={pageTitle}
      />

      <meta
        name="twitter:description"
        content={description}
      />

      {imageUrl && (
        <meta
          name="twitter:image"
          content={imageUrl}
        />
      )}
    </>
  )
}

export default SEO

