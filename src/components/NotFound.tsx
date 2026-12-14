import { Link } from '@tanstack/react-router'

export function NotFound() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4 p-8 text-center">
      <h1 className="text-6xl font-bold text-slate-700">404</h1>
      <p className="text-slate-500">This page does not exist.</p>
      <Link to="/" className="rounded bg-slate-700 px-4 py-2 text-white">
        Go home
      </Link>
    </div>
  )
}
