import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { ThemeToggle } from '@/components/theme-toggle'
import { Squiggle } from '@/components/squiggle'

const tags = ['AI Experiment', 'Product Strategy', 'UX Research', 'Design', 'AI Strategy']

export function CarfyHero() {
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

        {/* Eyebrow + project status share one line */}
        <div className="mt-10 flex flex-wrap items-center gap-x-4 gap-y-3">
          <p className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-muted-foreground">
            CarFY AI · October – November 2024
          </p>
          <span className="inline-flex items-center gap-2 rounded-full border border-[var(--highlight)]/30 bg-[var(--highlight)]/10 px-3 py-1">
            <span className="size-1.5 rounded-full bg-[var(--highlight)]" />
            <span className="text-xs font-medium text-[var(--highlight)]">
              Self-initiated AI experiment
            </span>
          </span>
        </div>

        <h1 className="mt-6 max-w-3xl text-balance font-heading text-4xl font-bold leading-[1.05] tracking-tight text-foreground sm:text-5xl md:text-6xl">
          Finding your ideal car in a <Squiggle>single prompt</Squiggle>
        </h1>

        <p className="mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground">
          An AI-powered agent for streamlining car discovery in Car-as-a-Service
          platforms, designed end-to-end from product strategy to UX.
        </p>

        {/* Case-study tags */}
        <div className="mt-8 flex flex-wrap gap-2">
          {tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-[var(--highlight)]/40 bg-[var(--highlight)]/10 px-3 py-1 text-xs font-medium text-[var(--highlight)]"
            >
              {tag}
            </span>
          ))}
        </div>

      </div>
    </section>
  )
}
