import { getProducts } from '@/lib/directus'
import { createFileRoute, Link } from '@tanstack/react-router'

export const Route = createFileRoute('/products/_appLayout/')({
  loader: async () => {
    const products = await getProducts()
    return products
  },
  component: RouteComponent,
})

function RouteComponent() {
  const products = Route.useLoaderData()

  return (
    <div>
      <h1 className="mb-6 text-4xl font-bold text-slate-700">Products</h1>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {products?.map((product) => (
          <Link
            key={product.id}
            to="/products/$productId"
            params={{ productId: product.id }}
            className="overflow-hidden rounded-lg border transition hover:shadow-md"
          >
            <img
              src={`${import.meta.env.VITE_DIRECTUS_URL}/assets/${product.image}`}
              alt={product.name}
              className="h-48 w-full object-cover"
            />
            <div className="space-y-1 p-4">
              <h2 className="text-xl font-bold">{product.name}</h2>
              <p className="text-sm text-slate-500">{product.brief}</p>
              <p className="font-semibold">
                ${product.isOnSale ? product.sale : product.price}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}
