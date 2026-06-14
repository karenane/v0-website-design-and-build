'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import { cn } from '@/lib/utils'
import { ThemeToggle } from '@/components/theme-toggle'
import { navLinks as links } from '@/lib/site-data'

export function SiteHeader() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)

  // Hide the top nav on individual case study pages (/work/*, but not /work):
  // they have their own ← back link + floating section tabs
  if (pathname.startsWith('/work/') && pathname !== '/work') {
    return null
  }

  // A link is active for its own route and any nested route beneath it
  // (so /writing/[slug] still highlights "Writing"). "/" only matches exactly.
  const isActive = (href: string) =>
    href === '/'
      ? pathname === '/'
      : pathname === href || pathname.startsWith(`${href}/`)

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/85 backdrop-blur-md">
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-6 lg:px-10">
        <Link
          href="/"
          aria-label="Home"
          className="font-heading text-2xl font-bold tracking-tight text-foreground"
        >
          K
        </Link>

        {/* Right-aligned navigation */}
        <div className="flex items-center gap-6 lg:gap-8">
          <div className="hidden items-center gap-6 md:flex lg:gap-8">
            {links.map((link) => {
              const active = isActive(link.href)
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={active ? 'page' : undefined}
                  className={cn(
                    'relative py-1 text-sm transition-colors',
                    active
                      ? 'font-medium text-foreground'
                      : 'text-muted-foreground hover:text-foreground',
                  )}
                >
                  {link.label}
                  {active && (
                    <span className="absolute -bottom-0.5 left-0 h-0.5 w-full rounded-full bg-highlight" />
                  )}
                </Link>
              )
            })}
          </div>

          <ThemeToggle />
          <button
            type="button"
            aria-label="Toggle menu"
            onClick={() => setOpen((v) => !v)}
            className="flex size-10 items-center justify-center rounded-full border border-border text-foreground md:hidden"
          >
            {open ? <X className="size-4" /> : <Menu className="size-4" />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="border-t border-border bg-background md:hidden">
          <div className="flex flex-col px-6 py-3">
            {links.map((link) => {
              const active = isActive(link.href)
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  aria-current={active ? 'page' : undefined}
                  className={cn(
                    'border-l-2 py-2.5 pl-3 text-sm transition-colors',
                    active
                      ? 'border-highlight font-medium text-foreground'
                      : 'border-transparent text-muted-foreground hover:text-foreground',
                  )}
                >
                  {link.label}
                </Link>
              )
            })}
          </div>
        </div>
      )}
    </header>
  )
}
