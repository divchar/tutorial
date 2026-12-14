import type { Products } from '@/types'
import { createDirectus, rest, readItems } from '@directus/sdk'

type Schema = {
  products: Products[]
}

export const directus = createDirectus<Schema>('https://cms.demo-vps.xyz').with(
  rest(),
)

//----------------------- The Products Functions----------------------------

export async function getProducts(): Promise<Products[]> {
  return directus.request(
    readItems('products', {
      fields: [
        'id',
        'name',
        'brief',
        'description',
        'price',
        'sale',
        'quantity',
        'isOnSale',
        'category',
        'image',
      ],
    }),
  )
}

export async function getProductByID(id: string): Promise<Products | null> {
  const items = await directus.request(
    readItems('products', {
      filter: { id: { _eq: id } },
      fields: [
        '*',
        { tags: ['*'] },
        { brand_id: ['id', 'name', 'description'] },
      ],
      limit: 1,
    }),
  )
  return (items[0] as Products) ?? null
}
