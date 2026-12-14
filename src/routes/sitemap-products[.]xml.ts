// src/routes/sitemap-products[.]xml.ts
import { createFileRoute } from '@tanstack/react-router'
import {
  URLS_PER_SITEMAP,
  buildUrlset,
  cached,
  xmlResponse,
} from '@/lib/sitemap'
import { getProductCount, getSitemapEntries } from '@/lib/sitemap-data'

const TTL_SECONDS = 60 * 60

export const Route = createFileRoute('/sitemap-products.xml')({
  server: {
    handlers: {
      GET: async ({ request }) => {
        // Read ?page=2 from the address
        const raw = new URL(request.url).searchParams.get('page') ?? '1'
        const page = Number(raw)

        const total = await cached(
          'product-count',
          TTL_SECONDS,
          getProductCount,
        )
        const files = Math.max(1, Math.ceil(total / URLS_PER_SITEMAP))

        // Reject ?page=abc, ?page=0 and ?page=999999 before touching the cache
        if (!Number.isInteger(page) || page < 1 || page > files) {
          return new Response('Not found', { status: 404 })
        }

        const xml = await cached(
          `sitemap-products-${page}`,
          TTL_SECONDS,
          async () => buildUrlset(await getSitemapEntries(page)),
        )
        return xmlResponse(xml, TTL_SECONDS)
      },
    },
  },
})
