// Individual essay reading page — content lives on-site, no Medium redirect.

import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft } from 'lucide-react'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { getArticle, getArticles } from '@/lib/writing'

export const revalidate = 3600

interface Props {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  const articles = await getArticles()
  return articles.map((article) => ({ slug: article.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const article = await getArticle(slug)
  if (!article) return {}
  return {
    title: `${article.title} — Karen Iyakoregha`,
    description: article.excerpt,
    // The Medium post is the original — point search engines at it.
    alternates: { canonical: article.link },
  }
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params
  const article = await getArticle(slug)
  if (!article) notFound()

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <SiteHeader />
      <main className="flex-1">
        <div className="mx-auto max-w-3xl px-6 pb-24 pt-10 lg:px-10">
          {/* Back link */}
          <Link
            href="/writing"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
            Back to Writing
          </Link>

          {/* Header */}
          <header className="mt-10">
            {/* Category tags */}
            <div className="flex flex-wrap gap-2">
              {article.categories.map((cat) => (
                <span
                  key={cat}
                  className="rounded-full border border-[var(--highlight)]/40 bg-[var(--highlight)]/10 px-3 py-1 text-xs font-medium text-[var(--highlight)]"
                >
                  {cat}
                </span>
              ))}
            </div>

            {/* Title */}
            <h1 className="mt-6 text-balance font-heading text-4xl font-bold leading-[1.1] tracking-tight text-foreground md:text-5xl">
              {article.title}
            </h1>

            {/* Byline */}
            <p className="mt-5 text-sm text-muted-foreground">
              Originally published on{' '}
              <a
                href={article.link}
                target="_blank"
                rel="noreferrer"
                className="font-medium text-foreground underline decoration-border underline-offset-4 transition-colors hover:decoration-foreground"
              >
                Medium
              </a>{' '}
              · {article.fullDate} · {article.readTime}
            </p>

            <div className="mt-8 border-t border-border" />
          </header>

          {/* Article prose */}
          <article
            className="prose-karen mt-10"
            dangerouslySetInnerHTML={{ __html: article.content }}
          />
        </div>
      </main>
      <SiteFooter />
    </div>
  )
}
