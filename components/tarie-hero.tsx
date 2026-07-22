import Link from 'next/link'
import { ArrowLeft, ShieldCheck } from 'lucide-react'
import { ThemeToggle } from '@/components/theme-toggle'
import { MarkerHighlight } from '@/components/marker-highlight'

export function TarieHero() {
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
        <div className="mt-10 flex flex-wrap items-center gap-x-4 gap-y-3">
          <p className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-muted-foreground">
            Tarié · Present
          </p>
          <span className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50/60 px-3 py-1 dark:border-emerald-900/50 dark:bg-emerald-950/20">
            <span className="size-1.5 rounded-full bg-emerald-500" />
            <span className="text-xs font-medium text-emerald-800 dark:text-emerald-400">
              Pilot Active — Delta State, Nigeria
            </span>
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--highlight)]/40 bg-[var(--highlight)]/10 px-3 py-1">
            <ShieldCheck className="size-3.5 text-[var(--highlight)]" />
            <span className="text-xs font-medium text-[var(--highlight)]">
              Acting Official · Delta State · Full clearance
            </span>
          </span>
        </div>

        <h1 className="mt-6 max-w-3xl text-balance font-heading text-4xl font-bold leading-[1.05] tracking-tight text-foreground sm:text-5xl md:text-6xl">
          Modernizing Governance Systems for <MarkerHighlight>Africa</MarkerHighlight>
        </h1>

        <p className="mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground">
          End-to-End Product Designer · Systems Thinker · Design Engineer · Systems Architect, AI Conversion design
        </p>

      </div>
    </section>
  )
}
