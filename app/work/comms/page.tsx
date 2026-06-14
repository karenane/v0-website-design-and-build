import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'

export const metadata: Metadata = {
  title: 'COMMS — Karen Iyakoregha',
  description:
    'COMMS — building African entertainment infrastructure. A 0→1 venture from product vision to brand and go-to-market.',
}

const pillars = [
  {
    title: 'Entertainment',
    body: 'A platform built around how African audiences actually discover, consume, and pay for entertainment — designed for the realities of the market, not imported assumptions.',
  },
  {
    title: 'Infrastructure',
    body: 'The connective layer between creators, distributors, and audiences — the rails that the next generation of African entertainment products can build on top of.',
  },
  {
    title: '0→1 Building',
    body: 'Built from zero — product vision, system design, brand, and go-to-market — as Founder & CEO, with the same end-to-end ownership that defines the rest of this work.',
  },
]

export default function CommsWorkPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <SiteHeader />
      <main className="flex-1">
        <section className="border-b border-border">
          <div className="mx-auto max-w-7xl px-6 py-20 md:py-28 lg:px-10">
            <Link
              href="/work"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              <ArrowLeft className="size-4" />
              Back to work
            </Link>
            <p className="mt-10 font-mono text-xs font-bold uppercase tracking-[0.2em] text-muted-foreground">
              COMMS · Founder &amp; CEO
            </p>
            <h1 className="mt-6 max-w-3xl text-balance font-heading text-4xl font-bold leading-[1.05] tracking-tight text-foreground sm:text-5xl md:text-6xl">
              Building African entertainment infrastructure.
            </h1>
            <p className="mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground">
              A 0→1 venture building the infrastructure layer for African
              entertainment — from product vision to brand and go-to-market.
            </p>

            <div className="mt-12 flex items-center justify-center overflow-hidden rounded-2xl border border-border bg-secondary px-6 py-20">
              <Image
                src="/logos/comms.png"
                alt="COMMS logo"
                width={420}
                height={160}
                className="h-auto w-1/2 max-w-[320px] object-contain"
                priority
              />
            </div>
          </div>
        </section>

        <section className="bg-secondary/40">
          <div className="mx-auto max-w-7xl px-6 py-16 md:py-24 lg:px-10">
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
                href="/work"
                className="inline-flex items-center justify-center rounded-full border border-border bg-card px-7 py-3.5 text-sm font-medium text-foreground transition-colors hover:bg-secondary"
              >
                Back to work
              </Link>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  )
}
