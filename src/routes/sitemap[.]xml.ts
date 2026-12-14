// src/routes/sitemap[.]xml.ts
import { createFileRoute } from '@tanstack/react-router'
import {
  URLS_PER_SITEMAP,
  buildSitemapIndex,
  buildUrlset,
  cached,
  xmlResponse,
} from '@/lib/sitemap'
import { getProductCount, getSitemapEntries } from '@/lib/sitemap-data'

const TTL_SECONDS = 60 * 60 // rebuild at most once an hour

export const Route = createFileRoute('/sitemap.xml')({
  server: {
    handlers: {
      GET: async () => {
        const xml = await cached('sitemap-main', TTL_SECONDS, async () => {
          const total = await getProductCount()
          const files = Math.max(1, Math.ceil(total / URLS_PER_SITEMAP))

          // Small store: one file is enough
          if (files === 1) return buildUrlset(await getSitemapEntries(1))

          // Big store: list the numbered files instead
          return buildSitemapIndex(
            Array.from({ length: files }, (_, i) => ({
              path: `/sitemap-products.xml?page=${i + 1}`,
            })),
          )
        })
        return xmlResponse(xml, TTL_SECONDS)
      },
    },
  },
})
