// src/lib/sitemap.ts

/** The base address of the site, with no trailing slash. */
export const SITE_URL = (
  process.env.SITE_URL ?? 'http://localhost:3000'
).replace(/\/+$/, '')

/** Google's limit is 50,000 URLs per sitemap file. We stay well under it. */
export const URLS_PER_SITEMAP = 5000

export type SitemapEntry = {
  path: string // must start with a slash, e.g. '/products/8ff...'
  lastmod?: string | Date | null
}

/** Make text safe to place inside an XML element. */
export function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;') // must run first, or it would re-escape the others
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;')
}

/** Turn a Directus timestamp into the W3C format sitemaps expect. */
export function toLastmod(value?: string | Date | null): string | undefined {
  if (!value) return undefined
  const date = value instanceof Date ? value : new Date(value)
  if (Number.isNaN(date.getTime())) return undefined // skip bad dates
  return date.toISOString() // e.g. 2026-11-27T14:03:22.000Z
}

const XML_HEADER = '<?xml version="1.0" encoding="UTF-8"?>'
const NAMESPACE = 'http://www.sitemaps.org/schemas/sitemap/0.9'

function lastmodTag(value?: string | Date | null) {
  const lastmod = toLastmod(value)
  return lastmod ? `<lastmod>${lastmod}</lastmod>` : ''
}

export function buildUrlset(entries: SitemapEntry[]): string {
  const urls = entries
    .map(
      (e) =>
        `  <url><loc>${escapeXml(SITE_URL + e.path)}</loc>${lastmodTag(e.lastmod)}</url>`,
    )
    .join('\n')
  return `${XML_HEADER}\n<urlset xmlns="${NAMESPACE}">\n${urls}\n</urlset>`
}

export function buildSitemapIndex(entries: SitemapEntry[]): string {
  const items = entries
    .map(
      (e) =>
        `  <sitemap><loc>${escapeXml(SITE_URL + e.path)}</loc>${lastmodTag(e.lastmod)}</sitemap>`,
    )
    .join('\n')
  return `${XML_HEADER}\n<sitemapindex xmlns="${NAMESPACE}">\n${items}\n</sitemapindex>`
}

type CacheEntry = { value: unknown; expires: number }
const cache = new Map<string, CacheEntry>()

/**
 * Remember the result of `build` for `ttlSeconds`, so Directus is not
 * queried every time a crawler asks for the sitemap.
 */
export async function cached<T>(
  key: string,
  ttlSeconds: number,
  build: () => Promise<T>,
): Promise<T> {
  const hit = cache.get(key)
  if (hit && hit.expires > Date.now()) return hit.value as T
  const value = await build()
  cache.set(key, { value, expires: Date.now() + ttlSeconds * 1000 })
  return value
}

export function xmlResponse(xml: string, ttlSeconds: number): Response {
  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': `public, max-age=0, s-maxage=${ttlSeconds}, stale-while-revalidate=86400`,
    },
  })
}
