import type { Metadata } from 'next'
import { ArrowRight } from 'lucide-react'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { appearances, speakingTopics, contactEmail } from '@/lib/site-data'

export const metadata: Metadata = {
  title: 'Speaking — Karen Iyakoregha',
  description:
    'Karen Iyakoregha speaks on governance design, civic technology, African systems thinking, and building products that challenge structural failures.',
}

export default function SpeakingPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <SiteHeader />
      <main className="flex-1">
        {/* Hero */}
        <section className="border-b border-border">
          <div className="mx-auto max-w-6xl px-6 py-20 md:py-28">
            <h1 className="max-w-3xl text-balance font-heading text-4xl font-bold leading-[1.05] tracking-tight text-foreground sm:text-5xl md:text-6xl">
              Speaking &amp; Conversations
            </h1>
            <p className="mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground">
              I speak on governance design, civic technology, African systems
              thinking, and building products that challenge structural
              failures. Available for conferences, panels, and podcasts
              globally.
            </p>
            <a
              href={`mailto:${contactEmail}?subject=Speaking%20invitation`}
              className="group mt-10 inline-flex items-center gap-2 text-sm font-medium text-foreground"
            >
              Invite me to speak
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </a>
          </div>
        </section>

        {/* Selected appearances */}
        <section className="border-b border-border">
          <div className="mx-auto max-w-6xl px-6 py-16 md:py-20">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
              Selected appearances
            </p>
            <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {appearances.map((item) => (
                <article
                  key={item.title}
                  className="flex min-h-[280px] flex-col justify-between rounded-2xl border border-border bg-card p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
                >
                  <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
                    {item.type}
                  </p>
                  <div>
                    <h2 className="font-heading text-2xl font-bold tracking-tight text-foreground">
                      {item.title}
                    </h2>
                    <p className="mt-3 text-pretty text-sm leading-relaxed text-muted-foreground">
                      {item.detail}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Topics */}
        <section className="bg-secondary/40">
          <div className="mx-auto max-w-6xl px-6 py-16 md:py-20">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
              Topics
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              {speakingTopics.map((topic) => (
                <span
                  key={topic}
                  className="rounded-full border border-border bg-card px-5 py-2.5 text-sm font-medium text-foreground"
                >
                  {topic}
                </span>
              ))}
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  )
}
