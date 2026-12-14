import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/_appLayout/contact')({
  component: RouteComponent,
})

function RouteComponent() {
  return (
    <div className="p-8">
      <h1 className="font-bold text-5xl text-slate-700">Contact</h1>
    </div>
  )
}
