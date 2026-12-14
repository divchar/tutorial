import { Link } from '@tanstack/react-router'
import NavLinks from './NavLinks'
import { useEffect, useState } from 'react'
import { X, Menu } from 'lucide-react'
import { cn } from '@/lib/utils'

export default function Header() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }

    document.addEventListener('keydown', onKeyDown)
    document.body.style.overflow = 'hidden'

    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <header className="border-b border-slate-700/20 bg-white">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">
        <Link to="/" className="text-lg font-bold">
          Demo Store
        </Link>

        {/* Desktop navigation: hidden on phones, shown from md up */}
        <nav aria-label="Main" className="hidden md:block">
          <NavLinks
            listClass="flex items-center gap-6"
            linkClass="text-sm font-medium text-neutral-600 hover:text-black"
          />
        </nav>
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="mobile-menu"
          className="flex size-11 items-center justify-center rounded-md md:hidden"
        >
          {open ? <X className="size-6" /> : <Menu className="size-6" />}
        </button>
      </div>
      <div
        aria-hidden="true"
        onClick={() => setOpen(false)}
        className={cn(
          'fixed inset-0 z-40 bg-black/50 transition-opacity duration-300 md:hidden',
          open ? 'opacity-100' : 'pointer-events-none opacity-0',
        )}
      />
      <nav
        id="mobile-menu"
        aria-label="Mobile"
        className={cn(
          'fixed inset-y-0 right-0 z-50 w-72 bg-white p-6 shadow-xl transition-transform duration-300 ease-out md:hidden',
          open ? 'translate-x-0' : 'translate-x-full',
        )}
      >
        <button
          type="button"
          onClick={() => setOpen(false)}
          aria-label="Close menu"
          className="mb-6 ml-auto block rounded p-2 hover:bg-gray-100"
        >
          <X className="size-6" />
        </button>
        <NavLinks
          listClass="flex flex-col gap-4"
          linkClass="text-lg text-gray-600 hover:text-black"
          onNavigate={() => setOpen(false)}
        />
      </nav>
    </header>
  )
}
