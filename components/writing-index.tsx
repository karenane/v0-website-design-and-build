'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { MEDIUM_PROFILE_URL, type ArticleSummary } from '@/lib/writing'

const CATEGORY_ORDER = ['Thoughts', 'Building', 'Product']

// ─── Category Pill ────────────────────────────────────────────────────────────

function CategoryPill({
  label,
  active,
  onClick,
}: {
  label: string
  active: boolean
  onClick: () => void
}) {
  return (
    <button
      onClick={onClick}
      className={`shrink-0 rounded-full px-5 py-2 text-sm font-medium transition-colors ${
        active
          ? 'bg-primary text-primary-foreground'
          : 'border border-border bg-transparent text-muted-foreground hover:text-foreground'
      }`}
    >
      {label}
    </button>
  )
}

// ─── Article Tag ─────────────────────────────────────────────────────────────

function ArticleTag({ label }: { label: string }) {
  return (
    <span className="rounded-full border border-[var(--highlight)]/40 bg-[var(--highlight)]/10 px-3 py-1 text-xs font-medium text-[var(--highlight)]">
      {label}
    </span>
  )
}

// ─── Featured Essay ───────────────────────────────────────────────────────────

function FeaturedEssay({ article }: { article: ArticleSummary }) {
  return (
    <section className="border-b border-border bg-background">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-6 py-16 md:py-20 lg:grid-cols-2 lg:gap-16 lg:px-10">
        {/* Left col */}
        <div>
          <p className="font-mono text-xs font-bold uppercase tracking-[0.22em] text-highlight">
            Featured Essay
          </p>
          <p className="mt-3 font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground">
            {article.date} / {article.readTime}
          </p>
        </div>

        {/* Right col */}
        <div className="flex flex-col gap-5">
          <div className="flex flex-wrap gap-2">
            {article.categories.map((cat) => (
              <ArticleTag key={cat} label={cat} />
            ))}
          </div>
          <h2 className="text-balance font-heading text-4xl font-bold leading-[1.08] tracking-tight text-foreground lg:text-5xl">
            {article.title}
          </h2>
          <p className="text-pretty text-base leading-relaxed text-muted-foreground lg:text-lg">
            {article.excerpt}
          </p>
          <Link
            href={`/writing/${article.slug}`}
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-foreground/70 transition-opacity hover:opacity-70"
          >
            Read essay <ArrowRight className="size-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  )
}

// ─── Article Card ─────────────────────────────────────────────────────────────

function ArticleCard({ article }: { article: ArticleSummary }) {
  return (
    <Link
      href={`/writing/${article.slug}`}
      className="group flex flex-col gap-4 rounded-2xl border border-border bg-card p-6 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg lg:p-8"
    >
      <div className="flex flex-wrap gap-2">
        {article.categories.map((cat) => (
          <ArticleTag key={cat} label={cat} />
        ))}
      </div>
      <h3 className="text-balance font-heading text-xl font-bold leading-snug tracking-tight text-foreground transition-colors group-hover:text-foreground/80">
        {article.title}
      </h3>
      <p className="line-clamp-3 text-pretty text-sm leading-relaxed text-muted-foreground">
        {article.excerpt}
      </p>
      <div className="mt-auto flex items-center justify-between border-t border-border pt-4">
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground">
          {article.date} · {article.readTime}
        </p>
        <ArrowRight
          className="size-4 text-muted-foreground transition-transform group-hover:translate-x-1"
          aria-hidden="true"
        />
      </div>
    </Link>
  )
}

// ─── Index (filters + featured + grid) ───────────────────────────────────────

export function WritingIndex({ articles }: { articles: ArticleSummary[] }) {
  const [activeCategory, setActiveCategory] = useState('All')

  // Feed unavailable (or nothing approved in it) — point at Medium instead.
  if (articles.length === 0) {
    return (
      <section className="bg-background py-16 md:py-20">
        <div className="mx-auto max-w-6xl px-6 lg:px-10">
          <div className="rounded-2xl border border-border bg-card px-8 py-16 text-center">
            <p className="text-pretty text-base text-muted-foreground">
              Essays are taking a moment to load. In the meantime, read along on{' '}
              <a
                href={MEDIUM_PROFILE_URL}
                target="_blank"
                rel="noreferrer"
                className="font-medium text-foreground underline underline-offset-4"
              >
                Medium
              </a>
              .
            </p>
          </div>
        </div>
      </section>
    )
  }

  const categories = [
    'All',
    ...CATEGORY_ORDER.filter((cat) =>
      articles.some((article) => article.categories.includes(cat)),
    ),
  ]

  const featured = articles.find((article) => article.featured)

  const filtered =
    activeCategory === 'All'
      ? articles
      : articles.filter((article) => article.categories.includes(activeCategory))

  return (
    <>
      {/* Category filters */}
      <div className="sticky top-16 z-40 border-b border-border bg-background/85 backdrop-blur-md">
        <div className="mx-auto max-w-6xl px-6 lg:px-10">
          <div className="hide-scrollbar flex items-center gap-2 overflow-x-auto py-4">
            {categories.map((cat) => (
              <CategoryPill
                key={cat}
                label={cat}
                active={activeCategory === cat}
                onClick={() => setActiveCategory(cat)}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Featured essay */}
      {featured && activeCategory === 'All' && <FeaturedEssay article={featured} />}

      {/* All articles grid */}
      <section className="bg-background py-16 md:py-20">
        <div className="mx-auto max-w-6xl px-6 lg:px-10">
          <div className="mb-10 flex items-end justify-between gap-4">
            <h2 className="font-heading text-2xl font-bold tracking-tight text-foreground">
              {activeCategory === 'All' ? 'All Essays' : activeCategory}
            </h2>
            <a
              href={MEDIUM_PROFILE_URL}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              Follow on Medium
              <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </div>
          {filtered.length > 0 ? (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {filtered.map((article) => (
                <ArticleCard key={article.slug} article={article} />
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-border bg-card px-8 py-16 text-center">
              <p className="text-muted-foreground">No essays in this category yet.</p>
            </div>
          )}
        </div>
      </section>
    </>
  )
}
