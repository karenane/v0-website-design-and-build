import type { Metadata } from 'next'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { WritingIndex } from '@/components/writing-index'
import { getArticles } from '@/lib/writing'

export const revalidate = 3600

export const metadata: Metadata = {
  title: 'Writing — Karen Iyakoregha',
  description:
    'Essays by Karen Iyakoregha on governance design, civic technology, African systems thinking, and building products from 0 to 1.',
}

export default async function WritingPage() {
  const articles = await getArticles()
  // The index only needs metadata — keep the article HTML out of the client payload.
  const summaries = articles.map(({ content: _content, ...summary }) => summary)

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <SiteHeader />
      <main className="flex-1">
        {/* Hero */}
        <section className="border-b border-border bg-background">
          <div className="mx-auto max-w-6xl px-6 py-20 lg:px-10 lg:py-28">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
              Writing
            </p>
            <h1 className="mt-6 max-w-3xl text-balance font-heading text-4xl font-bold leading-[1.06] tracking-tight text-foreground md:text-5xl lg:text-6xl">
              Notes on systems, governance &amp; building.
            </h1>
            <p className="mt-6 max-w-xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
              Essays on governance design, civic technology, and what it takes
              to build products that challenge structural failures. Originally
              published on Medium — readable right here.
            </p>
          </div>
        </section>

        <WritingIndex articles={summaries} />
      </main>
      <SiteFooter />
    </div>
  )
}
