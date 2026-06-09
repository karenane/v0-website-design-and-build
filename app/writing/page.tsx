import type { Metadata } from 'next'
import { ArrowUpRight } from 'lucide-react'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { WritingList } from '@/components/writing-list'

export const metadata: Metadata = {
  title: 'Writing — Karen Iyakoregha',
  description:
    'Essays by Karen Iyakoregha on governance design, civic technology, African systems thinking, and building products from 0 to 1.',
}

export default function WritingPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <SiteHeader />
      <main className="flex-1">
        <section className="border-b border-border">
          <div className="mx-auto max-w-3xl px-6 py-20 md:py-28">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
              Writing
            </p>
            <h1 className="mt-6 text-balance font-heading text-4xl font-bold leading-[1.05] tracking-tight text-foreground sm:text-5xl md:text-6xl">
              Notes on systems, governance &amp; building.
            </h1>
            <p className="mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground">
              Essays on governance design, civic technology, and what it takes
              to build products that challenge structural failures. Published on
              Medium.
            </p>
            <a
              href="https://medium.com/@kareniyakoregha"
              target="_blank"
              rel="noreferrer"
              className="group mt-8 inline-flex items-center gap-2 text-sm font-medium text-foreground"
            >
              Follow on Medium
              <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </div>
        </section>

        <section>
          <div className="mx-auto max-w-3xl px-6 py-16 md:py-20">
            <WritingList />
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  )
}
