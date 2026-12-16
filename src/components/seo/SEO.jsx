import { siteConfig } from "../../data/siteConfig";

export default function SEO({
  title,
  description = siteConfig.description,
  path = "/",
  image = siteConfig.image,
  imageAlt = siteConfig.imageAlt || "",
  type = "website",
  noindex = false,
}) {
  const baseUrl = siteConfig.url?.replace(/\/+$/, "") || "";

  const pageTitle = title
    ? `${title} | ${siteConfig.name}`
    : siteConfig.title;

  const indexingAllowed =
    siteConfig.indexingEnabled === true &&
    Boolean(baseUrl) &&
    !noindex;

  const normalizedPath =
    `/${path.replace(/^\/+|\/+$/g, "")}`;

  const canonicalPath =
    normalizedPath === "/"
      ? "/"
      : `${normalizedPath}/`;

  const canonical = baseUrl
    ? `${baseUrl}${canonicalPath}`
    : "";

  const imageUrl = image?.startsWith("https://")
    ? image
    : baseUrl && image?.startsWith("/")
      ? `${baseUrl}${image}`
      : "";

  return (
    <>
      <title>{pageTitle}</title>

      <meta name="description" content={description} />

      <meta
        name="robots"
        content={
          indexingAllowed
            ? "index, follow"
            : "noindex, follow"
        }
      />

      {canonical && !noindex && (
        <link rel="canonical" href={canonical} />
      )}

      <meta property="og:type" content={type} />

      <meta
        property="og:site_name"
        content={siteConfig.name}
      />

      <meta
        property="og:locale"
        content={siteConfig.locale}
      />

      <meta property="og:title" content={pageTitle} />

      <meta
        property="og:description"
        content={description}
      />

      {canonical && !noindex && (
        <meta property="og:url" content={canonical} />
      )}

      {imageUrl && (
        <>
          <meta property="og:image" content={imageUrl} />

          {imageAlt && (
            <meta
              property="og:image:alt"
              content={imageAlt}
            />
          )}
        </>
      )}

      <meta
        name="twitter:card"
        content={imageUrl ? "summary_large_image" : "summary"}
      />

      <meta name="twitter:title" content={pageTitle} />

      <meta
        name="twitter:description"
        content={description}
      />

      {imageUrl && (
        <>
          <meta name="twitter:image" content={imageUrl} />

          {imageAlt && (
            <meta
              name="twitter:image:alt"
              content={imageAlt}
            />
          )}
        </>
      )}
    </>
  );
}
