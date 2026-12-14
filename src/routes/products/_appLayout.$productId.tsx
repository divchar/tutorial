import { getProductByID } from '@/lib/directus'
import type { Tag } from '@/types'
import { createFileRoute, notFound, Link } from '@tanstack/react-router'

const UUID_PATTERN =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i

export const Route = createFileRoute('/products/_appLayout/$productId')({
  params: {
    parse: (params) => {
      if (!UUID_PATTERN.test(params.productId)) {
        throw new Error('Invalid product id')
      }
      return { productId: params.productId }
    },
    stringify: (params) => params,
  },
  loader: async ({ params }) => {
    const product = await getProductByID(params.productId)
    if (!product) throw notFound()
    return product
  },
  notFoundComponent: ProductNotFound,
  component: RouteComponent,
})
function ProductNotFound() {
  const { productId } = Route.useParams()

  return (
    <div className="space-y-4 py-12 text-center">
      <h1 className="text-3xl font-bold text-slate-700">Product not found</h1>
      <p className="text-slate-500">
        We could not find a product with the id <code>{productId}</code>.
      </p>
      <Link
        to="/products"
        className="inline-block rounded bg-slate-700 px-4 py-2 text-white"
      >
        See all products
      </Link>
    </div>
  )
}

function RouteComponent() {
  const product = Route.useLoaderData()

  const brand = typeof product.brand_id === 'object' ? product.brand_id : null
  const tags = (product.tags ?? []).filter(
    (t): t is Tag => typeof t === 'object',
  )
  const price = product.isOnSale ? product.sale : product.price

  return (
    <div className="grid gap-8 md:grid-cols-2">
      <img
        src={`${import.meta.env.VITE_DIRECTUS_URL}/assets/${product.image}`}
        alt={product.name}
        className="w-full rounded-lg object-cover"
      />

      <div className="space-y-4">
        {brand && (
          <p className="text-sm uppercase text-slate-500">{brand.name}</p>
        )}
        <h1 className="text-4xl font-bold text-slate-700">{product.name}</h1>
        <p className="text-lg text-slate-600">{product.brief}</p>

        <p className="text-3xl font-semibold">
          ${price}
          {product.isOnSale && (
            <span className="ml-3 text-lg text-slate-400 line-through">
              ${product.price}
            </span>
          )}
        </p>

        <p className="text-slate-600">{product.description}</p>

        <ul className="flex flex-wrap gap-2">
          {tags.map((tag) => (
            <li
              key={tag.id}
              className="rounded-full bg-slate-100 px-3 py-1 text-sm"
            >
              {tag.name}
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
