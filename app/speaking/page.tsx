import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, Users } from 'lucide-react'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'

export const metadata: Metadata = {
  title: 'Speaking — Karen Iyakoregha',
  description:
    'Keynote talks and appearances on systems design, governance technology, and building in Africa — including presentations to the Delta State Government, the Directorate of Local Government & Chieftaincy Affairs, and NDDC.',
}

// ─── Types ────────────────────────────────────────────────────────────────────

type BadgeVariant = 'amber' | 'teal' | 'green'

type Appearance = {
  id: string
  meta: string // e.g. 'Keynote · May 2026'
  title: string // institution / venue — the big line on the card
  subtitle: string // the talk
  image: {
    src: string // path under /public — '' shows a styled fallback until the photo is ready
    alt: string
  }
  status: { label: string; variant: BadgeVariant }
}

// ─── Appearance data — update image.src when photos are ready ─────────────────

const APPEARANCES: Appearance[] = [
  {
    id: 'delta-state-gov',
    meta: 'Keynote · May 2026',
    title: 'Delta State Government House',
    subtitle: 'Tarié Governance Intelligence System — Government Presentation',
    image: {
      src: '/images/speaking/engagement-1-main.jpg',
      alt: 'Visitor credential at Delta State Government House — PSG Office, DTGH/DOP/043, May 2026',
    },
    status: { label: 'Pilot discussions ongoing', variant: 'amber' },
  },
  {
    id: 'commissioner-lga',
    meta: 'Keynote · May 2026',
    title: 'Delta State Government Secretariat',
    subtitle: 'Modernizing Local Governance Processes — Commissioner Presentation',
    image: {
      src: '', // ← add photo when ready
      alt: 'Karen presenting at the Directorate of Local Government & Chieftaincy Affairs, May 2026',
    },
    status: { label: 'Convening 25 LGA Chairmen — upcoming', variant: 'teal' },
  },
  {
    id: 'nddc',
    meta: 'Keynote · February 2026',
    title: 'Niger Delta Development Commission',
    subtitle: 'Tarié Governance Initiative — NDDC Presentation',
    image: {
      src: '', // ← add photo when ready
      alt: 'Karen presenting at NDDC Delta State, February 2026',
    },
    status: { label: 'Partnership discussions ongoing', variant: 'amber' },
  },
]

const TOPICS = [
  'Systems design',
  'Governance Tools',
  'GovTech',
  'African Systems Thinking',
  'Strategy',
  'Product',
  'Building Products That Challenge Structural Failures',
]

// ─── Badge ────────────────────────────────────────────────────────────────────

const BADGE_STYLES: Record<BadgeVariant, string> = {
  amber:
    'bg-amber-100/70 text-amber-900 ring-1 ring-amber-600/30 dark:bg-amber-950/50 dark:text-amber-300 dark:ring-amber-700/60',
  teal: 'bg-teal-100/70 text-teal-900 ring-1 ring-teal-600/30 dark:bg-teal-950/50 dark:text-teal-300 dark:ring-teal-700/60',
  green:
    'bg-emerald-100/70 text-emerald-900 ring-1 ring-emerald-600/30 dark:bg-emerald-950/50 dark:text-emerald-300 dark:ring-emerald-700/60',
}
const BADGE_DOT: Record<BadgeVariant, string> = {
  amber: 'bg-amber-600 dark:bg-amber-400',
  teal: 'bg-teal-600 dark:bg-teal-400',
  green: 'bg-emerald-600 dark:bg-emerald-400',
}

function Badge({ label, variant }: { label: string; variant: BadgeVariant }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium backdrop-blur-sm ${BADGE_STYLES[variant]}`}
    >
      <span className={`size-1.5 shrink-0 rounded-full ${BADGE_DOT[variant]}`} />
      {label}
    </span>
  )
}

// ─── Appearance card — vertical image with text overlay ───────────────────────

function AppearanceCard({
  appearance,
  priority = false,
}: {
  appearance: Appearance
  priority?: boolean
}) {
  return (
    <article className="group relative aspect-[4/5] overflow-hidden rounded-2xl border border-border bg-zinc-900">
      {appearance.image.src ? (
        <Image
          src={appearance.image.src}
          alt={appearance.image.alt}
          fill
          priority={priority}
          className="object-cover grayscale transition-all duration-700 group-hover:scale-[1.03] group-hover:grayscale-0"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
      ) : (
        // Fallback until the photo is ready
        <div className="absolute inset-0 bg-gradient-to-br from-zinc-800 via-zinc-900 to-zinc-950">
          <div className="absolute inset-x-0 top-[30%] flex flex-col items-center gap-2">
            <svg
              className="size-6 text-white/15"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909M3 20.25h18M21 12V6.75A2.25 2.25 0 0018.75 4.5H5.25A2.25 2.25 0 003 6.75v10.5"
              />
            </svg>
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/25">
              Photo coming soon
            </p>
          </div>
        </div>
      )}

      {/* Bottom gradient for text legibility */}
      <div className="absolute inset-x-0 bottom-0 h-3/5 bg-gradient-to-t from-black/90 via-black/45 to-transparent" />

      {/* Status */}
      <div className="absolute left-4 top-4">
        <Badge {...appearance.status} />
      </div>

      {/* Overlay text */}
      <div className="absolute inset-x-0 bottom-0 flex flex-col gap-2.5 p-6">
        <p className="flex items-center gap-2 text-sm font-medium text-amber-300">
          <Users className="size-4 shrink-0" aria-hidden="true" />
          {appearance.meta}
        </p>
        <h3 className="text-balance font-heading text-2xl font-bold leading-tight tracking-tight text-white">
          {appearance.title}
        </h3>
        <p className="text-pretty text-sm leading-relaxed text-white/70">
          {appearance.subtitle}
        </p>
      </div>
    </article>
  )
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function SpeakingPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <SiteHeader />
      <main className="flex-1">
        {/* Hero */}
        <section className="border-b border-border bg-background py-20 lg:py-28">
          <div className="mx-auto max-w-6xl px-6 lg:px-10">
            <h1 className="max-w-3xl text-balance font-heading text-4xl font-bold leading-[1.06] tracking-tight text-foreground md:text-5xl lg:text-6xl">
              Speaking, talks and appearances
            </h1>
            <p className="mt-6 max-w-2xl text-pretty font-heading text-xl font-semibold tracking-tight text-foreground/90 sm:text-2xl">
              On Systems design, product, and building in Africa.
            </p>
            <p className="mt-4 max-w-2xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
              I speak on governance technology, African systems thinking,
              Strategy &amp; AI, and building products that challenge
              structural failures. Available for conferences, panels, and
              podcasts globally.
            </p>
            <div className="mt-10">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
              >
                Invite me to speak
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>

        {/* Selected appearances */}
        <section className="border-b border-border bg-background py-16 lg:py-20">
          <div className="mx-auto max-w-6xl px-6 lg:px-10">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
              Selected appearances
            </p>
            <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
              {APPEARANCES.map((a, i) => (
                <AppearanceCard key={a.id} appearance={a} priority={i === 0} />
              ))}
            </div>
            <p className="mt-8 font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground/40">
              This page updates as engagements are confirmed. Last updated:
              June 2026.
            </p>
          </div>
        </section>

        {/* Topics */}
        <section className="bg-secondary/40">
          <div className="mx-auto max-w-6xl px-6 py-16 md:py-20 lg:px-10">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
              Topics
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              {TOPICS.map((topic) => (
                <span
                  key={topic}
                  className="rounded-full border border-border bg-card px-5 py-2.5 text-sm font-medium text-foreground"
                >
                  {topic}
                </span>
              ))}
            </div>
            <blockquote className="mt-12 max-w-xl border-l-2 border-foreground/20 pl-5">
              <p className="text-pretty text-base italic leading-relaxed text-muted-foreground">
                “Most of these conversations started with a proposal and a
                belief that the right people, given the right data, will make
                better decisions. I speak to move things forward.”
              </p>
            </blockquote>
          </div>
        </section>

        {/* CTA */}
        <section className="border-t border-border bg-secondary/30 py-20 lg:py-28">
          <div className="mx-auto max-w-6xl px-6 lg:px-10">
            <p className="text-xs font-medium uppercase tracking-[0.22em] text-muted-foreground">
              Get in touch
            </p>
            <h2 className="mt-5 max-w-xl text-balance font-heading text-3xl font-bold tracking-tight text-foreground md:text-4xl">
              Invite me to speak
            </h2>
            <p className="mt-5 max-w-lg text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
              I speak on governance technology, governance systems, product
              strategy, and building in Africa.{' '}
              <span className="font-medium text-foreground">Proposals welcome.</span>
            </p>
            <div className="mt-8">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
              >
                Get in touch
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  )
}
