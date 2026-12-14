import { Link } from '@tanstack/react-router'
import { navLinks } from '@/lib/nav'
import type { NavLinksProps } from '@/types'

export default function NavLinks({
  listClass,
  linkClass,
  onNavigate,
  activeClass = 'text-black underline underline-offset-4',
}: NavLinksProps) {
  return (
    <ul className={listClass}>
      {navLinks.map((link) => (
        <li key={link.to}>
          <Link
            to={link.to}
            activeOptions={{ exact: link.to === '/' }}
            className={linkClass}
            activeProps={{ className: activeClass }}
            onClick={onNavigate}
          >
            {link.label}
          </Link>
        </li>
      ))}
    </ul>
  )
}
