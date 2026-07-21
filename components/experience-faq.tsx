'use client'

import { earlierWork, type WorkProject } from '@/lib/site-data'

const ORDER = ['gooddeeds', 'andela', 'invygo', 'bundle', 'kuda', 'punterclash']

const projects = ORDER.map((id) =>
  earlierWork.find((p) => p.id === id),
).filter((p): p is WorkProject => Boolean(p))

const companyNames = projects.map((p) => p.company)

export function ExperienceFaq() {
  return (
    <section className="border-t border-border bg-secondary/40 py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6 lg:px-10">
        <div className="flex flex-col items-center text-center">
          <p className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-highlight">
            Work Experiences
          </p>
          <h2 className="mt-4 text-balance font-heading text-3xl font-bold leading-[1.1] tracking-tight text-foreground md:text-4xl">
            Products built across fintech, crypto, e-commerce and SaaS
            enterprises.
          </h2>
          <p className="mt-5 max-w-2xl text-pretty leading-relaxed text-muted-foreground">
            A closer look at the products, the problems they faced, and the
            outcomes the design work drove.
          </p>
          <p className="mt-8 font-heading text-lg font-bold tracking-tight text-foreground">
            {companyNames.join('  ·  ')}
          </p>
        </div>
      </div>
    </section>
  )
}
