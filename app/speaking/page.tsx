import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'

export const metadata: Metadata = {
  title: 'Speaking — Karen Iyakoregha',
  description:
    'Keynote talks and appearances on systems design, governance technology, and building in Africa — including presentations to the Delta State Government, the Directorate of Local Government & Chieftaincy Affairs, and NDDC.',
}

// ─── Types ────────────────────────────────────────────────────────────────────

type BadgeVariant = 'amber' | 'teal' | 'green'

type Engagement = {
  id: string
  date: string
  title: string
  venue: string
  audience: string
  format: string
  description: string
  badge: { label: string; variant: BadgeVariant }
  logo: { src: string; alt: string }
  image: {
    src: string // path under /public
    alt: string
    caption: string // rendered inside the image card, below the photo
  }
  callout?: string
}

// ─── Engagement data ──────────────────────────────────────────────────────────

const DELTA_STATE_LOGO = {
  src: '/images/speaking/logo-delta-state.jpg',
  alt: 'Seal of the Government of Delta State, Nigeria',
}

const NDDC_LOGO = {
  src: '/images/speaking/logo-nddc.jpg',
  alt: 'Niger Delta Development Commission emblem',
}

const ENGAGEMENTS: Engagement[] = [
  {
    id: 'delta-state-gov',
    date: 'May 11, 2026',
    title: 'Tarié Governance Intelligence System — Government Presentation',
    venue: 'Delta State Government House, Asaba, Nigeria',
    audience:
      'Government officials, Delta State; including the Principal Secretary to the Delta State Government',
    format: 'Keynote presentation (following submission of formal proposal)',
    description:
      "Presented Tarié's governance intelligence platform directly to Delta State Government officials at Government House, Asaba. The engagement included a direct audience with the Principal Secretary to the Delta State Government, a significant milestone in Tarié's path to deploying Africa's first citizen-government intelligence system across Delta State's 25 Local Government Areas. Pilot discussions are ongoing.",
    badge: { label: 'Pilot discussions ongoing', variant: 'amber' },
    logo: DELTA_STATE_LOGO,
    image: {
      src: '/images/speaking/engagement-1-main.jpg',
      alt: 'Visitor credential at Delta State Government House — PSG Office, DTGH/DOP/043, May 2026',
      caption: 'Visitor credential, DSG, May 2026',
    },
  },
  {
    id: 'commissioner-lga',
    date: 'May 5, 2026',
    title: 'Modernizing Local Governance Processes — Commissioner Presentation',
    venue:
      'Directorate of Local Government & Chieftaincy Affairs, Delta State Government Secretariat, Asaba',
    audience:
      'Commissioner for Local Government & Chieftaincy Affairs + 5 directorate team members',
    format:
      'Keynote presentation (Commissioner received and reviewed formal proposal before extending invitation)',
    description:
      'Presented to the Commissioner and Directorate of Local Government and Chieftaincy Affairs, Delta State, one of the most strategically significant engagements to date. Local government officials are the closest tier of governance to citizens, making their adoption of the Tarié Intelligence Dashboard the highest-impact entry point for the pilot. Following the meeting, a formal request to convene all 25 Local Government Chairmen for a full presentation was submitted. That engagement is forthcoming.',
    badge: { label: 'Convening 25 LGA Chairmen — upcoming', variant: 'teal' },
    logo: DELTA_STATE_LOGO,
    image: {
      src: '/images/speaking/engagement-2-main.jpg',
      alt: 'Karen at the Delta State Government Secretariat for the Commissioner presentation, May 2026',
      caption: 'On site — Delta State Government Secretariat, Asaba, May 2026',
    },
    callout:
      "Delta State has 25 Local Government Areas. Getting LGA chairmen on the dashboard isn't just a product win. It's democratic infrastructure at scale.",
  },
  {
    id: 'nddc',
    date: 'February 18, 2026',
    title: 'Tarié Governance Initiative — NDDC Presentation',
    venue: 'Niger Delta Development Commission (NDDC), Delta State',
    audience: 'Deputy Director, NDDC Delta State + 5 key stakeholders',
    format: 'Keynote presentation (following submission of formal proposal)',
    description:
      "Invited by the Deputy Director of NDDC Delta State to present the Tarié Governance Intelligence project to a room of key institutional stakeholders. The engagement followed a formal proposal submission and opened discussions around a potential partnership between national development committees that could expand Tarié's reach across NDDC's operational footprint, covering up to 8 additional Nigerian states.",
    badge: { label: 'Partnership discussions ongoing', variant: 'amber' },
    logo: NDDC_LOGO,
    image: {
      src: '/images/speaking/engagement-3-main.jpg',
      alt: 'Karen at NDDC Delta State for the Tarié Governance Initiative presentation, February 2026',
      caption: 'On site — NDDC Delta State, February 2026',
    },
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
// Semantic status badge — color + dot convey each engagement's state.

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
      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium ${BADGE_STYLES[variant]}`}
    >
      <span className={`size-1.5 shrink-0 rounded-full ${BADGE_DOT[variant]}`} />
      {label}
    </span>
  )
}

// ─── Engagement card ──────────────────────────────────────────────────────────

function EngagementCard({
  engagement,
  priority = false,
  reverse = false,
}: {
  engagement: Engagement
  priority?: boolean
  /** On web, flip which side the image sits on (alternates down the page). */
  reverse?: boolean
}) {
  return (
    <article className="border-b border-border py-14 last:border-0">
      <div
        className={`grid grid-cols-1 gap-8 lg:items-center lg:gap-14 ${
          reverse ? 'lg:grid-cols-[0.72fr_1fr]' : 'lg:grid-cols-[1fr_0.72fr]'
        }`}
      >
        {/* Text column */}
        <div className={`flex flex-col gap-6 ${reverse ? 'lg:order-2' : ''}`}>
          {/* Date + badge */}
          <div className="flex flex-wrap items-center gap-3">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
              {engagement.date}
            </p>
            <Badge {...engagement.badge} />
          </div>

          {/* Title */}
          <h2 className="text-balance font-heading text-2xl font-bold leading-tight tracking-tight text-foreground md:text-3xl">
            {engagement.title}
          </h2>

          {/* Logo + venue / audience / format */}
          <div className="flex items-center gap-4">
            <Image
              src={engagement.logo.src}
              alt={engagement.logo.alt}
              width={96}
              height={96}
              className="size-12 shrink-0 rounded-full bg-white object-contain p-1 ring-1 ring-border"
            />
            <div className="flex flex-col gap-1.5">
              <p className="text-sm font-medium text-foreground/80">{engagement.venue}</p>
              <p className="text-sm text-muted-foreground">{engagement.audience}</p>
              <p className="text-xs italic text-muted-foreground">{engagement.format}</p>
            </div>
          </div>

          {/* Description */}
          <p className="text-pretty text-base leading-relaxed text-foreground/75">
            {engagement.description}
          </p>

          {/* Callout */}
          {engagement.callout && (
            <blockquote className="border-l-2 border-foreground/20 pl-5">
              <p className="text-pretty text-sm italic leading-relaxed text-muted-foreground">
                {engagement.callout}
              </p>
            </blockquote>
          )}
        </div>

        {/* Image column — photo beside the text, with its reference caption below */}
        <figure
          className={`w-full overflow-hidden rounded-xl border border-border bg-card ${
            reverse ? 'lg:order-1' : ''
          }`}
        >
          <div className="relative aspect-[4/5] overflow-hidden bg-secondary/40">
            <Image
              src={engagement.image.src}
              alt={engagement.image.alt}
              fill
              priority={priority}
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 512px"
            />
          </div>
          <figcaption className="border-t border-border px-4 py-3 font-mono text-[10px] uppercase leading-relaxed tracking-[0.18em] text-muted-foreground">
            {engagement.image.caption}
          </figcaption>
        </figure>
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
        <section className="border-b border-border bg-background py-20 md:py-28">
          <div className="mx-auto max-w-6xl px-6 lg:px-10">
            <h1 className="max-w-3xl text-balance font-heading text-4xl font-bold leading-[1.06] tracking-tight text-foreground md:text-5xl lg:text-6xl">
              Speaking, talks and appearances
            </h1>
            <p className="mt-6 max-w-2xl text-pretty font-heading text-xl font-semibold tracking-tight text-foreground/90 sm:text-2xl">
              On systems design, product, and building in Africa.
            </p>
            <p className="mt-4 max-w-2xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
              I speak on governance technology, African systems thinking,
              strategy and AI, and building products that challenge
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

        {/* Topics */}
        <section className="border-b border-border bg-secondary/40">
          <div className="mx-auto max-w-6xl px-6 py-16 md:py-20 lg:px-10">
            <p className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-highlight">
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

        {/* Selected appearances */}
        <section className="bg-background py-16 md:py-20">
          <div className="mx-auto max-w-6xl px-6 lg:px-10">
            <p className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-highlight">
              Selected appearances
            </p>
            {ENGAGEMENTS.map((e, i) => (
              <EngagementCard
                key={e.id}
                engagement={e}
                priority={i === 0}
                reverse={i % 2 === 1}
              />
            ))}
            <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground/40">
              This page updates as engagements are confirmed. Last updated:
              June 2026.
            </p>
          </div>
        </section>

        {/* CTA */}
        <section className="border-t border-border bg-secondary/40 py-20 md:py-28">
          <div className="mx-auto max-w-6xl px-6 lg:px-10">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-highlight">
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
