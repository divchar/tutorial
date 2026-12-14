import { Link, createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/_appLayout/')({ component: Home })

function Home() {
  return (
    <div className="mx-auto max-w-7xl px-4">
      {/* Sale banner */}
      <section className="my-4 flex flex-col gap-4 rounded bg-stone-200 p-6 md:flex-row md:items-center md:justify-between md:p-8">
        <div>
          <p className="mb-3 inline-block rounded-full bg-slate-800 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-white">
            Limited time
          </p>
          <h1 className="mb-2 text-4xl font-extrabold text-slate-700 md:text-5xl">
            Thanksgiving Sale
          </h1>
          <p className="text-slate-600">
            Stay ahead of the crowd, begin your holiday shopping before stocks
            disappear. <br className="hidden md:block" /> Get special giveaways
            on Thursdays
          </p>
        </div>
        <p className="text-5xl font-extrabold text-slate-700 md:text-right">
          30%
          <span className="block text-xl font-bold text-stone-500">
            off everything
          </span>
        </p>
      </section>

      {/* Hero */}
      <section className="relative my-4 h-[70vh] min-h-96 overflow-hidden rounded">
        <img
          src="/assets/images/men.jpg"
          alt=""
          fetchPriority="high"
          className="absolute inset-0 size-full object-cover"
        />
        <div className="absolute inset-0 bg-linear-to-t from-black/70 via-black/20 to-transparent" />
        <div className="relative flex h-full flex-col justify-end p-6 text-white md:p-12">
          <h2 className="mb-3 max-w-xl text-4xl font-bold md:text-6xl">
            Dress for the season
          </h2>
          <p className="mb-6 max-w-md text-lg text-white/85">
            Coats, suits and accessories, all 30% off until Thanksgiving.
          </p>
          <Link
            to="/products"
            className="w-fit rounded-full bg-white px-6 py-3 font-semibold text-slate-800 transition hover:bg-stone-200"
          >
            Shop the sale
          </Link>
        </div>
      </section>
    </div>
  )
}
