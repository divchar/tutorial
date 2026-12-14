import { createFileRoute } from '@tanstack/react-router'
import { seo } from '@/lib/seo'

export const Route = createFileRoute('/_appLayout/about')({
  head: () => ({
    meta: seo({
      title: 'About Us',
      description: 'This is the About Us page for the Demo Store.',
      path: '/about',
    }),
  }),
  component: RouteComponent,
})

function RouteComponent() {
  return (
    <div className="p-8">
      <h1 className="font-bold text-5xl text-slate-700">About</h1>
    </div>
  )
}
