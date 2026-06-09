import type { Metadata } from 'next'
import Link from 'next/link'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'

export const metadata: Metadata = {
  title: 'Tarié — Karen Iyakoregha',
  description:
    "Tarié is Africa's first AI-powered governance intelligence infrastructure — a citizen-facing app paired with a government intelligence dashboard.",
}

const pillars = [
  {
    title: 'Citizen App',
    body: 'A consumer-grade app that turns governance into something people can actually see, track, and act on — closing the gap between the state and the people inside it.',
  },
  {
    title: 'Government Intelligence',
    body: 'An AI-powered dashboard that gives institutions real signal — surfacing what is working, what is failing, and where to act, in near real time.',
  },
  {
    title: 'Systems Redesign',
    body: "Nigeria's governance architecture is over 70 years old — inherited, colonial, and never redesigned. Tarié is the first serious attempt to change that at a systems level.",
  },
]

export default function TariePage() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <SiteHeader />
      <main className="flex-1">
        <section className="border-b border-border">
          <div className="mx-auto max-w-5xl px-6 py-20 md:py-28">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
              Tarié · Founder &amp; CEO
            </p>
            <h1 className="mt-6 max-w-3xl text-balance font-heading text-4xl font-bold leading-[1.05] tracking-tight text-foreground sm:text-5xl md:text-6xl">
              Africa&apos;s first AI-powered governance intelligence
              infrastructure.
            </h1>
            <p className="mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground">
              A two-sided platform — a citizen-facing app and an AI-powered
              government intelligence dashboard — built from zero, with active
              institutional traction in Delta State.
            </p>
          </div>
        </section>

        <section className="bg-secondary/40">
          <div className="mx-auto max-w-5xl px-6 py-16 md:py-24">
            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {pillars.map((p) => (
                <div
                  key={p.title}
                  className="rounded-2xl border border-border bg-card p-7"
                >
                  <h2 className="font-heading text-lg font-bold tracking-tight text-foreground">
                    {p.title}
                  </h2>
                  <p className="mt-3 text-pretty text-sm leading-relaxed text-muted-foreground">
                    {p.body}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-14 flex flex-wrap items-center gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center rounded-full bg-primary px-7 py-3.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
              >
                Get in touch
              </Link>
              <Link
                href="/"
                className="inline-flex items-center justify-center rounded-full border border-border bg-card px-7 py-3.5 text-sm font-medium text-foreground transition-colors hover:bg-secondary"
              >
                Back to about
              </Link>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  )
}
