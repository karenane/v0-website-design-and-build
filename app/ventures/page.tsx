import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { TariePipelineFlow } from '@/components/tarie-pipeline'

export const metadata: Metadata = {
  title: 'Ventures — Karen Iyakoregha',
  description:
    "Systems I'm building — two first-of-its-kind ventures. Tarié modernizes how government operates; Comms modernizes the stories that shape behavior. Same founder, same systems-lens approach to African development.",
}

// Tarié "How it works" + product breakdown + AI-layer note are temporarily hidden
// (request 2026-06-13). Flip to true to restore them.
const SHOW_TARIE_DETAILS = false

// Hand-drawn marker circle around a word — terracotta accent (cf. Squiggle on /work).
function Circled({ children }: { children: React.ReactNode }) {
  return (
    <span className="relative inline-block">
      {children}
      <svg
        aria-hidden="true"
        viewBox="0 0 100 50"
        preserveAspectRatio="none"
        className="pointer-events-none absolute -left-[8%] -top-[16%] h-[132%] w-[116%] text-highlight"
      >
        <path
          d="M50 5 C76 3 95 13 94 25 C93 40 70 46 47 46 C21 46 6 37 6 24 C6 11 31 4 58 4 C73 4 87 7 93 12"
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
    </span>
  )
}

export default function VenturesPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <SiteHeader />
      <main className="flex-1">
        {/* ── HERO ─────────────────────────────────────────────────────── */}
        <section className="border-b border-border">
          <div className="mx-auto max-w-6xl px-6 py-20 md:py-28 lg:px-10">
            <h1 className="max-w-4xl text-balance font-heading text-4xl font-bold leading-[1.05] tracking-tight text-foreground sm:text-5xl md:text-6xl">
              Systems I&apos;m building — <Circled>Two</Circled>{' '}
              First-of-Its-Kind Ventures
            </h1>
            <p className="mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground">
              The ventures I build are bets on better systems. Tarié modernizes
              how government operates. Comms modernizes the stories that shape
              behavior. Same founder, same systems-lens approach to African
              development.
            </p>
          </div>
        </section>

        {/* ── TARIÉ ────────────────────────────────────────────────────── */}
        <section className="border-b border-border bg-background">
          <div className="mx-auto max-w-6xl px-6 py-20 md:py-28 lg:px-10">
            {/* Header — logo + sector + live status */}
            <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
              <span className="inline-flex items-center rounded-xl bg-white px-4 py-2.5 ring-1 ring-border">
                <Image
                  src="/images/tarie logo no bg.png"
                  alt="Tarié"
                  width={120}
                  height={48}
                  className="h-8 w-auto"
                />
              </span>
              <span className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-muted-foreground">
                Governance Infrastructure
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100/70 px-3 py-1 text-xs font-medium text-emerald-900 ring-1 ring-emerald-600/30 dark:bg-emerald-950/50 dark:text-emerald-300 dark:ring-emerald-700/60">
                <span className="size-1.5 rounded-full bg-emerald-600 dark:bg-emerald-400" />
                Live · tarie.org
              </span>
            </div>

            {/* Positioning */}
            <h2 className="mt-9 max-w-3xl text-balance font-heading text-3xl font-bold leading-[1.1] tracking-tight text-foreground md:text-4xl lg:text-[2.75rem]">
              Modernizing Governance Systems
            </h2>
            <p className="mt-6 max-w-3xl text-pretty text-xl leading-relaxed text-foreground/90">
              Designing Africa&apos;s first AI-powered governance intelligence
              infrastructure.
            </p>

            {/* Thesis */}
            <div className="mt-12 max-w-3xl">
              <p className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-highlight">
                The Thesis
              </p>
              <div className="mt-6 space-y-6 text-pretty text-base leading-relaxed text-muted-foreground md:text-lg">
                <p>
                  Nigeria&apos;s governance framework was inherited from a colonial
                  administration over 80 years ago and remains fundamentally
                  unchanged from colonial-era systems. In the decades since
                  independence, political systems have changed hands repeatedly,
                  but the underlying architecture has remained largely unchanged.
                  There is still no standardized, accessible channel through which
                  citizens can report failures, propose solutions, and influence
                  the policies that affect their everyday lives. This gap has
                  persisted across administrations, parties, and decades.
                </p>
                <p>
                  The problem is structural and systemic. So is our solution — two
                  interconnected products, a unified Governance OS.
                </p>
                <p className="font-medium text-foreground/85">
                  Citizens generate signal → AI synthesises it → government
                  receives and acts → citizens see accountability → trust in
                  institutions is rebuilt.
                </p>
              </div>
            </div>

            {/* How it works + product breakdown + AI-layer note — temporarily
                hidden per request (2026-06-13); flip SHOW_TARIE_DETAILS to restore. */}
            {SHOW_TARIE_DETAILS && (
              <>
            {/* How it works — the Tarié pipeline (same flow as the case study) */}
            <div className="mt-16 md:mt-20">
              <TariePipelineFlow />
            </div>

            {/* The solution — two interconnected products, plain text */}
            <div className="mt-16 md:mt-20">
              <p className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-highlight">
                The Solution — Two Interconnected Products
              </p>
              <div className="mt-8 grid grid-cols-1 gap-10 md:grid-cols-2 md:gap-12">
                <div className="border-t border-border pt-6">
                  <div className="flex items-baseline gap-3">
                    <span className="font-mono text-xs text-highlight">
                      01
                    </span>
                    <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
                      Free · Public-facing
                    </span>
                  </div>
                  <h3 className="mt-3 font-heading text-xl font-bold tracking-tight text-foreground">
                    The Citizen App
                  </h3>
                  <p className="mt-3 text-pretty leading-relaxed text-muted-foreground">
                    A cross-platform mobile app (iOS and Android) that gives every
                    Nigerian a structured, direct channel to report issues, track
                    accountability, access services, and reach their
                    representatives. Free for all citizens — and Tarié&apos;s
                    primary data-acquisition layer.
                  </p>
                </div>
                <div className="border-t border-border pt-6">
                  <div className="flex items-baseline gap-3">
                    <span className="font-mono text-xs text-highlight">
                      02
                    </span>
                    <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
                      B2G SaaS
                    </span>
                  </div>
                  <h3 className="mt-3 font-heading text-xl font-bold tracking-tight text-foreground">
                    The Governance Intelligence Dashboard
                  </h3>
                  <p className="mt-3 text-pretty leading-relaxed text-muted-foreground">
                    A web-based control room for government institutions, designed
                    around Nigeria&apos;s existing governance structure, with
                    role-specific features mapped to federal, state, and local
                    tiers. It surfaces citizen data as actionable, AI-powered
                    intelligence — a local government chairman sees different
                    signals than a federal minister.
                  </p>
                </div>
              </div>
              <p className="mt-10 max-w-3xl text-pretty text-base leading-relaxed text-foreground/80 md:text-lg">
                Together they create a closed feedback loop: citizens generate
                signal → AI synthesises it → government receives and acts →
                citizens see accountability → trust in institutions is rebuilt.
              </p>
            </div>

            {/* AI layer + CTA */}
            <blockquote className="mt-12 max-w-2xl border-l-2 border-highlight/50 pl-5">
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-highlight">
                The AI Layer
              </p>
              <p className="mt-2 text-pretty text-lg leading-relaxed text-foreground">
                AI is central to the value proposition — not a feature.
              </p>
            </blockquote>
              </>
            )}

            {/* CTAs */}
            <div className="mt-12 flex flex-wrap items-center gap-3">
              <a
                href="https://www.tarie.org"
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
              >
                Visit tarie.org
                <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
              <Link
                href="/work/tarie"
                className="group inline-flex items-center gap-2 rounded-full border border-border px-7 py-3.5 text-sm font-medium text-foreground transition-colors hover:bg-secondary"
              >
                Read the brief
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </div>
          </div>
        </section>

        {/* ── COMMS ────────────────────────────────────────────────────── */}
        <section className="border-b border-border bg-secondary/40">
          <div className="mx-auto max-w-6xl px-6 py-20 md:py-28 lg:px-10">
            {/* Header — wordmark + sector */}
            <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
              <span className="inline-flex items-center rounded-xl bg-foreground px-4 py-2.5">
                <span className="font-heading text-lg font-bold tracking-[0.18em] text-background">
                  COMMS
                </span>
              </span>
              <span className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-muted-foreground">
                Cultural Infrastructure
              </span>
            </div>

            {/* Positioning */}
            <h2 className="mt-9 max-w-3xl text-balance font-heading text-3xl font-bold leading-[1.1] tracking-tight text-foreground md:text-4xl lg:text-[2.75rem]">
              Repairing Systems Through Story
            </h2>
            <p className="mt-6 max-w-3xl text-pretty text-xl leading-relaxed text-foreground/90">
              Building the connective tissue between African capital, stories, and
              creators — using entertainment to repair broken systems.
            </p>

            {/* Accelerator status */}
            <div className="mt-8 inline-flex w-fit items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50/60 px-3.5 py-1.5 dark:border-emerald-900/50 dark:bg-emerald-950/20">
              <span className="size-1.5 rounded-full bg-emerald-500" />
              <span className="text-xs font-medium text-emerald-800 dark:text-emerald-400">
                African Impact Initiative · Country Innovation Cohort
              </span>
            </div>

            {/* Thesis pull-quote */}
            <blockquote className="mt-10 max-w-2xl border-l-2 border-foreground/20 pl-5">
              <p className="text-pretty font-heading text-xl font-semibold leading-snug tracking-tight text-foreground md:text-2xl">
                People don&apos;t lack values — they lack cultural evidence that
                those values lead to good outcomes.
              </p>
            </blockquote>

            {/* Body */}
            <div className="mt-10 max-w-3xl space-y-6 text-pretty text-base leading-relaxed text-muted-foreground md:text-lg">
              <p>
                Comms was selected for the African Impact Initiative&apos;s
                accelerator bootcamp. It connects large capital institutions,
                citizens, and creative talent to produce globally distributed
                content with coordinated behavioral intent — turning
                entertainment into a delivery system for civic values.
              </p>
              <p>
                Unlike policy (which requires enforcement) or infrastructure
                (which requires maintenance), cultural change through
                entertainment is self-sustaining at zero marginal cost once
                distributed.
              </p>
            </div>

            {/* Status — site not live yet */}
            <div className="mt-10">
              <span className="inline-flex w-fit items-center gap-2 rounded-full border border-border px-7 py-3.5 text-sm font-medium text-muted-foreground">
                <span className="size-1.5 rounded-full bg-muted-foreground/60" />
                Website coming soon
              </span>
            </div>
          </div>
        </section>

        {/* ── HOW THEY FIT TOGETHER (closing statement) ────────────────── */}
        <section className="border-t border-border bg-background">
          <div className="mx-auto max-w-5xl px-6 py-20 md:py-28 lg:px-10">
            <div className="rounded-3xl bg-foreground px-8 py-16 text-center text-background md:px-16 md:py-20">
              <p className="font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-background/60">
                How they fit together
              </p>
              <h2 className="mx-auto mt-7 max-w-3xl text-balance font-heading text-2xl font-bold uppercase leading-[1.3] tracking-tight md:text-[1.75rem] lg:text-[2rem]">
                Africa&apos;s development challenges aren&apos;t resource
                problems—they&apos;re infrastructure and narrative problems. Comms
                coordinates the narrative layer that shapes civic development,
                Tarié builds the operational connective tissue.
              </h2>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  )
}
