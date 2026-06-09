import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

type FeaturedProject = {
  company: string
  title: string
  description: string
  tags: string[]
  href: string
  meta?: string
}

const tarie: FeaturedProject = {
  company: 'Tarié',
  title: "Africa's first citizen-government digital system, powered by AI",
  description:
    'Governance Intelligence — a two-sided platform pairing a citizen app with an AI-powered government dashboard, designed and built from zero.',
  tags: ['Govtech', 'AI', 'Civic', '0→1'],
  href: '/work/tarie',
}

const comms: FeaturedProject = {
  company: 'COMMS',
  title: 'Building African entertainment infrastructure',
  description:
    'A 0→1 venture building the infrastructure layer for African entertainment — from product vision to brand and go-to-market.',
  tags: ['Entertainment', 'Infrastructure', '0→1'],
  href: '/work/comms',
  meta: 'ACTIVE · FOUNDER & CEO',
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
          className="rounded-full bg-secondary px-3 py-1 text-xs font-medium text-secondary-foreground"
        >
          {tag}
        </span>
      ))}
    </div>
  )
}

export function FeaturedWork() {
  return (
    <section className="bg-background py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="flex flex-col gap-4">
          <p className="text-xs font-medium uppercase tracking-[0.22em] text-muted-foreground">
            Selected Work
          </p>
          <h2 className="max-w-xl text-balance font-heading text-3xl font-semibold tracking-tight text-foreground md:text-4xl">
            Products built across fintech, crypto, and AI.
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          {/* Tarié */}
          <Link
            href={tarie.href}
            className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
          >
            <div className="relative aspect-[16/10] overflow-hidden">
              <Image
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Overview_Governance%20Intelligence-Dh3uYXMJM0p6Q5UhwUGstyU7pz0Jt9.png"
                alt="Tarié Governance Intelligence dashboard — executive overview"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover object-left-top transition-transform duration-500 group-hover:scale-[1.03]"
              />
              {/* Floating frosted caption badge */}
              <div className="absolute bottom-4 left-4 max-w-[78%] rounded-xl border border-white/20 bg-foreground/65 px-4 py-3 shadow-lg backdrop-blur-md">
                <p className="font-heading text-sm font-semibold leading-tight text-background">
                  Tarié Governance Intelligence
                </p>
                <p className="mt-1 text-xs leading-snug text-background/80">
                  Africa&apos;s first citizen-government digital system, powered
                  by AI
                </p>
              </div>
            </div>
            <div className="flex flex-1 flex-col p-6 lg:p-8">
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
            <div className="relative flex aspect-[16/10] items-center justify-center overflow-hidden bg-secondary">
              <Image
                src="/logos/comms.png"
                alt="COMMS logo"
                width={320}
                height={120}
                className="h-auto w-1/2 max-w-[260px] object-contain transition-transform duration-500 group-hover:scale-[1.03]"
              />
            </div>
            <div className="flex flex-1 flex-col p-6 lg:p-8">
              <span className="text-sm font-semibold text-foreground">
                {comms.company}
              </span>
              <h3 className="mt-3 text-balance font-heading text-xl font-semibold leading-snug text-foreground">
                {comms.title}
              </h3>
              <p className="mt-3 text-pretty text-sm leading-relaxed text-muted-foreground">
                {comms.description}
              </p>
              {comms.meta ? (
                <p className="mt-4 font-mono text-xs uppercase tracking-wider text-muted-foreground">
                  {comms.meta}
                </p>
              ) : null}
              <div className="mt-5">
                <Tags tags={comms.tags} />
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
