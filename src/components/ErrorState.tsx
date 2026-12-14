import { useEffect } from 'react'
import {
  Link,
  useRouter,
  useRouterState,
  type ErrorComponentProps,
} from '@tanstack/react-router'

function getMessage(error: unknown) {
  if (error instanceof Error) return error.message
  try {
    return JSON.stringify(error, null, 2) ?? String(error)
  } catch {
    // JSON.stringify throws on circular objects
    return String(error)
  }
}

export function ErrorState({ error, reset }: ErrorComponentProps) {
  const router = useRouter()
  const isLoading = useRouterState({ select: (s) => s.isLoading })

  // Log once per error, not on every render
  useEffect(() => {
    console.error(error)
  }, [error])

  function retry() {
    reset()
    router.invalidate()
  }

  return (
    <div role="alert" className="space-y-4 py-12 text-center">
      <h1 className="text-3xl font-bold text-slate-700">
        Something went wrong
      </h1>
      <p className="text-slate-500">We hit a problem loading this page.</p>

      {import.meta.env.DEV && (
        <pre className="mx-auto max-w-xl overflow-auto rounded bg-slate-100 p-3 text-left text-sm">
          {getMessage(error)}
        </pre>
      )}

      <div className="flex justify-center gap-3">
        <button
          type="button"
          onClick={retry}
          disabled={isLoading}
          className="rounded bg-slate-700 px-4 py-2 text-white disabled:opacity-50"
        >
          {isLoading ? 'Retrying…' : 'Try again'}
        </button>
        <Link to="/" className="rounded border px-4 py-2">
          Go home
        </Link>
      </div>
    </div>
  )
}
