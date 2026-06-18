import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

type FeaturedProject = {
  company: string
  title: string
  description: string
  tags: string[]
  href: string
}

const tarie: FeaturedProject = {
  company: 'Tarié',
  title: 'Governance Intelligence',
  description:
    "Africa's first citizen-government modernized governance system. A two-sided platform pairing a citizen app with an AI-powered government intelligence interface.",
  tags: ['Govtech', 'Systems Design', 'Design Engineering', '0→1 Strategy'],
  href: '/work/tarie',
}

const comms: FeaturedProject = {
  company: 'COMMS',
  title: 'Building African entertainment infrastructure',
  description:
    'A 0→1 venture building the infrastructure layer for African entertainment, from product vision to brand and go-to-market.',
  tags: ['Entertainment', 'Infrastructure', '0→1'],
  href: '/work/comms',
}

const carfy: FeaturedProject = {
  company: 'CarFY AI',
  title: 'Finding your ideal car in a single prompt',
  description:
    'A self-initiated AI experiment: an agent that turns car discovery on Car-as-a-Service platforms into a single prompt, designed end-to-end from product strategy to UX research.',
  tags: ['AI Experiment', 'Product Strategy', 'UX Research', 'AI Strategy'],
  href: '/work/carfyAI',
}

function ReadMore() {
  return (
    <span className="mt-auto inline-flex w-fit items-center gap-1.5 rounded-full border border-border bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors group-hover:border-foreground/40">
      Read More
      <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
    </span>
  )
}

function Tags({ tags }: { tags: string[] }) {
  return (
    <div className="flex flex-wrap gap-2">
      {tags.map((tag) => (
        <span
          key={tag}
          className="rounded-full border border-[var(--highlight)]/40 bg-[var(--highlight)]/10 px-3 py-1 text-xs font-medium text-[var(--highlight)]"
        >
          {tag}
        </span>
      ))}
    </div>
  )
}

export function FeaturedWork() {
  return (
    <section className="bg-background py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-6 lg:px-10">
        <div className="flex flex-col gap-4">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-highlight">
            Case studies
          </p>
          <h2 className="max-w-xl text-balance font-heading text-3xl font-semibold tracking-tight text-foreground md:text-4xl">
            Selected Work
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:mt-14">
          {/* Tarié */}
          <Link
            href={tarie.href}
            className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
          >
            <div className="relative aspect-[16/10] overflow-hidden">
              {/* Light / dark dashboard previews — LGA Maps & Zones */}
              <Image
                src="/images/lga-map-zones-light.png"
                alt="Tarié Governance Intelligence dashboard — LGA Maps & Zones"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03] dark:hidden"
              />
              <Image
                src="/images/lga-map-zones-dark.png"
                alt="Tarié Governance Intelligence dashboard — LGA Maps & Zones"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="hidden object-cover object-top transition-transform duration-500 group-hover:scale-[1.03] dark:block"
              />
            </div>
            <div className="flex flex-1 flex-col p-5 lg:p-6">
              <span className="text-sm font-semibold text-foreground">
                {tarie.company}
              </span>
              <h3 className="mt-3 text-balance font-heading text-xl font-semibold leading-snug text-foreground">
                {tarie.title}
              </h3>
              <p className="mt-3 text-pretty text-sm leading-relaxed text-muted-foreground">
                {tarie.description}
              </p>
              <div className="mt-5">
                <Tags tags={tarie.tags} />
              </div>
              <div className="pt-6">
                <ReadMore />
              </div>
            </div>
          </Link>

          {/* COMMS */}
          <Link
            href={comms.href}
            className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
          >
            {/* Full-bleed COMMS wordmark — cream/navy in light, inverted in dark */}
            <div className="relative flex aspect-[16/10] items-center justify-center overflow-hidden bg-[#F4EEE2] text-[#16202B] dark:bg-[#16202B] dark:text-[#F4EEE2]">
              <span className="font-heading text-5xl font-extrabold tracking-tight transition-transform duration-500 group-hover:scale-[1.03] sm:text-6xl md:text-7xl">
                COMMS
              </span>
            </div>
            <div className="flex flex-1 flex-col p-5 lg:p-6">
              <span className="text-sm font-semibold text-foreground">
                {comms.company}
              </span>
              <h3 className="mt-3 text-balance font-heading text-xl font-semibold leading-snug text-foreground">
                {comms.title}
              </h3>
              <p className="mt-3 text-pretty text-sm leading-relaxed text-muted-foreground">
                {comms.description}
              </p>
              <div className="mt-5">
                <Tags tags={comms.tags} />
              </div>
              <div className="pt-6">
                <ReadMore />
              </div>
            </div>
          </Link>

          {/* CarFY AI */}
          <Link
            href={carfy.href}
            className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
          >
            {/* CarFY brand keyframe — app concept on the CarFY-blue field (reads in both themes) */}
            <div className="relative aspect-[16/10] overflow-hidden">
              <Image
                src="/images/carfy-hero.jpg"
                alt="CarFY AI — app concept preview with the brand sparkle logo"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover object-left transition-transform duration-500 group-hover:scale-[1.03]"
              />
            </div>
            <div className="flex flex-1 flex-col p-5 lg:p-6">
              <span className="text-sm font-semibold text-foreground">
                {carfy.company}
              </span>
              <h3 className="mt-3 text-balance font-heading text-xl font-semibold leading-snug text-foreground">
                {carfy.title}
              </h3>
              <p className="mt-3 text-pretty text-sm leading-relaxed text-muted-foreground">
                {carfy.description}
              </p>
              <div className="mt-5">
                <Tags tags={carfy.tags} />
              </div>
              <div className="pt-6">
                <ReadMore />
              </div>
            </div>
          </Link>
        </div>
      </div>
    </section>
  )
}
