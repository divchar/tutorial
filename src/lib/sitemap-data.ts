// src/lib/sitemap-data.ts
import { aggregate, readItems } from '@directus/sdk'
import { directus } from '@/lib/directus'
import { URLS_PER_SITEMAP, type SitemapEntry } from '@/lib/sitemap'

// Pages that are not products. No lastmod: we cannot say when they changed.
const STATIC_PATHS = ['/', '/products', '/about']

/** How many products exist? Used to decide how many sitemap files we need. */
export async function getProductCount(): Promise<number> {
  const result = await directus.request(
    aggregate('products', {
      aggregate: { count: '*' },
      // query: { filter: { status: { _eq: 'published' } } },
    }),
  )
  return Number(result[0]?.count ?? 0) // Directus returns the count as a string
}

/** The sitemap entries for one numbered file (page 1 is the first). */
export async function getSitemapEntries(page: number): Promise<SitemapEntry[]> {
  const products = await directus.request(
    readItems('products', {
      fields: ['id', 'date_created', 'date_updated'],
      sort: ['id'], // a fixed order, so page 2 never repeats page 1
      limit: URLS_PER_SITEMAP,
      page,
      // filter: { status: { _eq: 'published' } },
    }),
  )

  // Directus leaves date_updated empty until an item is edited
  const productEntries = products.map((p) => ({
    path: `/products/${encodeURIComponent(p.id)}`,
    lastmod: p.date_updated ?? p.date_created,
  }))

  const staticEntries = page === 1 ? STATIC_PATHS.map((path) => ({ path })) : []
  return [...staticEntries, ...productEntries]
}
