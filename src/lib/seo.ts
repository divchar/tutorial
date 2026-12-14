const SITE_NAME = 'Demo Store'
const SITE_URL = 'https://your-store-domain.com'

export function seo({
  title,
  description,
  image,
  path,
}: {
  title?: string
  description?: string
  image?: string | null
  path?: string
}) {
  const fullTitle = title ? `${title} | ${SITE_NAME}` : SITE_NAME

  return [
    { title: fullTitle },
    { name: 'description', content: description ?? '' },
    { property: 'og:title', content: fullTitle },
    { property: 'og:description', content: description ?? '' },
    ...(image ? [{ property: 'og:image', content: image }] : []),
    ...(path ? [{ property: 'og:url', content: `${SITE_URL}${path}` }] : []),
  ]
}
