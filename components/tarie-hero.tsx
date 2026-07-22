'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { ThemeToggle } from '@/components/theme-toggle'
import { RoleChip } from '@/components/role-chip'

export function TarieHero() {
  const [session, setSession] = useState<{ ok: boolean; tier?: string; expiresAt?: number } | null>(null)
  const [now, setNow] = useState(() => Date.now())

  const isDev = process.env.NODE_ENV === 'development'

  useEffect(() => {
    if (isDev) {
      setSession({ ok: true, tier: 'unlimited', expiresAt: Date.now() + 365 * 24 * 60 * 60 * 1000 })
      return
    }
    fetch('/api/access/session', { cache: 'no-store' })
      .then(res => res.json())
      .then(data => setSession(data))
  }, [])

  useEffect(() => {
    if (session?.ok && session.tier !== 'unlimited' && session.expiresAt) {
      const id = setInterval(() => setNow(Date.now()), 30_000)
      return () => clearInterval(id)
    }
  }, [session])

  const expiresAt = session?.expiresAt ?? 0
  const unlimited = session?.tier === 'unlimited'
  const remaining = expiresAt - now
  const showChip = unlimited || (session?.ok && remaining > 0)

  return (
    <section className="w-full bg-background transition-colors duration-300">
      <div className="mx-auto max-w-6xl px-6 py-12 md:py-16 lg:px-10">

        {/* Top row: back link + appearance toggle */}
        <div className="flex items-center justify-between">
          <Link
            href="/work"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="size-4" />
            Back to work
          </Link>
          <ThemeToggle />
        </div>

        {/* Eyebrow + pilot status share one line */}
        <div className="mt-10 flex flex-wrap items-center justify-between gap-x-4 gap-y-3">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-3">
            <p className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-muted-foreground">
              Tarié · Present
            </p>
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50/60 px-3 py-1 dark:border-emerald-900/50 dark:bg-emerald-950/20">
              <span className="size-1.5 rounded-full bg-emerald-500" />
              <span className="text-xs font-medium text-emerald-800 dark:text-emerald-400">
                Pilot Active — Delta State, Nigeria
              </span>
            </span>
          </div>
          {showChip && (
            <RoleChip expiresAt={expiresAt} unlimited={unlimited} />
          )}
        </div>

        <h1 className="mt-6 max-w-3xl text-balance font-heading text-4xl font-bold leading-[1.05] tracking-tight text-foreground sm:text-5xl md:text-6xl">
          Building Nigeria&apos;s First<br />Governance Intelligence System
        </h1>

        <p className="mt-6 max-w-2xl whitespace-nowrap text-lg leading-relaxed text-muted-foreground">
          End-to-End Product Design · Design Engineer · Systems Design · AI Conversion Design
        </p>

      </div>
    </section>
  )
}
