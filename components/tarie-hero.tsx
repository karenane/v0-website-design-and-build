import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { ThemeToggle } from '@/components/theme-toggle'
import { Squiggle } from '@/components/squiggle'

export function TarieHero() {
  return (
    <section className="w-full bg-background transition-colors duration-300">
      <div className="mx-auto max-w-6xl px-6 py-20 md:py-28 lg:px-10">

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
        <div className="mt-10 flex flex-wrap items-center gap-x-4 gap-y-3">
          <p className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-muted-foreground">
            Tarié · December 2025 – Present
          </p>
          <span className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50/60 px-3 py-1 dark:border-emerald-900/50 dark:bg-emerald-950/20">
            <span className="size-1.5 rounded-full bg-emerald-500" />
            <span className="text-xs font-medium text-emerald-800 dark:text-emerald-400">
              Pilot Active — Delta State, Nigeria
            </span>
          </span>
        </div>

        <h1 className="mt-6 max-w-3xl text-balance font-heading text-4xl font-bold leading-[1.05] tracking-tight text-foreground sm:text-5xl md:text-6xl">
          Modernizing Governance Systems for <Squiggle>Africa</Squiggle>
        </h1>

        <p className="mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground">
          Founder · End-to-End Product Designer · Systems Thinker · Design Engineer
        </p>

      </div>
    </section>
  )
}
