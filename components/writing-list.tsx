'use client'

import useSWR from 'swr'
import { ArrowUpRight } from 'lucide-react'
import { contactEmail } from '@/lib/site-data'

type Article = {
  title: string
  link: string
  pubDate: string
  description: string
  categories: string[]
}

const fetcher = (url: string) => fetch(url).then((r) => r.json())

function formatDate(value: string) {
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return ''
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  })
}

export function WritingList() {
  const { data, isLoading } = useSWR<{ articles: Article[] }>(
    '/api/writing',
    fetcher,
    { revalidateOnFocus: false },
  )

  const articles = data?.articles ?? []

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 gap-4">
        {[0, 1, 2, 3].map((i) => (
          <div
            key={i}
            className="h-32 animate-pulse rounded-2xl border border-border bg-secondary/60"
          />
        ))}
      </div>
    )
  }

  if (articles.length === 0) {
    return (
      <div className="rounded-2xl border border-border bg-card p-10 text-center">
        <p className="text-pretty text-base text-muted-foreground">
          Fresh essays are on the way. In the meantime, follow along on{' '}
          <a
            href="https://medium.com/@kareniyakoregha"
            target="_blank"
            rel="noreferrer"
            className="font-medium text-foreground underline underline-offset-4"
          >
            Medium
          </a>{' '}
          or reach out at{' '}
          <a
            href={`mailto:${contactEmail}`}
            className="font-medium text-foreground underline underline-offset-4"
          >
            {contactEmail}
          </a>
          .
        </p>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 gap-4">
      {articles.map((article) => (
        <a
          key={article.link}
          href={article.link}
          target="_blank"
          rel="noreferrer"
          className="group flex flex-col gap-3 rounded-2xl border border-border bg-card p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
        >
          <div className="flex items-center gap-3">
            {article.pubDate ? (
              <span className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
                {formatDate(article.pubDate)}
              </span>
            ) : null}
            {article.categories.map((c) => (
              <span
                key={c}
                className="rounded-full border border-border px-2.5 py-0.5 text-[11px] font-medium text-muted-foreground"
              >
                {c}
              </span>
            ))}
          </div>
          <div className="flex items-start justify-between gap-4">
            <h2 className="text-balance font-heading text-xl font-bold tracking-tight text-foreground md:text-2xl">
              {article.title}
            </h2>
            <ArrowUpRight className="mt-1 size-5 shrink-0 text-muted-foreground transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-foreground" />
          </div>
          {article.description ? (
            <p className="text-pretty text-sm leading-relaxed text-muted-foreground">
              {article.description}…
            </p>
          ) : null}
        </a>
      ))}
    </div>
  )
}
