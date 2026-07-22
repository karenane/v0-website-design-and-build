import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { ThemeToggle } from '@/components/theme-toggle'
import { MarkerHighlight } from '@/components/marker-highlight'

const tags = ['Conversation Design', 'Conversational AI', 'NLU/Intent Design', 'UX Research', 'Design']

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

        {/* Eyebrow */}
        <p className="mt-10 font-mono text-xs font-bold uppercase tracking-[0.2em] text-muted-foreground">
          CarFY AI · October – November 2024
        </p>

        <h1 className="mt-6 max-w-3xl text-balance font-heading text-4xl font-bold leading-[1.05] tracking-tight text-foreground sm:text-5xl md:text-6xl">
          Finding your ideal car in a <MarkerHighlight>single prompt</MarkerHighlight>
        </h1>

        <p className="mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground">
          An AI-powered agent for streamlining car discovery in Car-as-a-Service
          platforms, designed end-to-end from the intent model to the interface.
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
