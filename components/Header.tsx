'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { pieceSrc } from '@/lib/paths'

const LINKS = [
  { href: '/learn', label: 'Learn' },
  { href: '/puzzles', label: 'Puzzles' },
  { href: '/play', label: 'Play' },
]

function isCurrent(path: string, href: string) {
  const clean = path.length > 1 && path.endsWith('/') ? path.slice(0, -1) : path
  return clean === href || clean.startsWith(`${href}/`)
}

export default function Header() {
  const path = usePathname() || '/'
  return (
    <header className="top">
      <Link href="/" className="brand">
        <img src={pieceSrc('w', 'n')} alt="" />
        Friendly Chess
      </Link>
      <nav aria-label="Main">
        {LINKS.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            aria-current={isCurrent(path, link.href) ? 'page' : undefined}
          >
            {link.label}
          </Link>
        ))}
      </nav>
    </header>
  )
}
