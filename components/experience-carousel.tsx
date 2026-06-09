'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { earlierWork } from '@/lib/site-data'

const ORDER = ['punterclash', 'kuda', 'bundle', 'binance', 'andela']

const projects = ORDER.map((id) =>
  earlierWork.find((p) => p.id === id),
).filter((p): p is NonNullable<typeof p> => Boolean(p))

const AUTO_INTERVAL = 7000

export function ExperienceCarousel() {
  const scrollerRef = useRef<HTMLDivElement>(null)
  const [paused, setPaused] = useState(false)

  const scrollByCard = useCallback((dir: 1 | -1) => {
    const scroller = scrollerRef.current
    if (!scroller) return
    const card = scroller.querySelector<HTMLElement>('[data-card]')
    const gap = 24
    const amount = card ? card.offsetWidth + gap : scroller.clientWidth * 0.8
    const maxScroll = scroller.scrollWidth - scroller.clientWidth

    if (dir === 1 && scroller.scrollLeft >= maxScroll - 4) {
      scroller.scrollTo({ left: 0, behavior: 'smooth' })
    } else if (dir === -1 && scroller.scrollLeft <= 4) {
      scroller.scrollTo({ left: maxScroll, behavior: 'smooth' })
    } else {
      scroller.scrollBy({ left: dir * amount, behavior: 'smooth' })
    }
  }, [])

  useEffect(() => {
    if (paused) return
    const interval = setInterval(() => scrollByCard(1), AUTO_INTERVAL)
    return () => clearInterval(interval)
  }, [paused, scrollByCard])

  return (
    <section className="overflow-hidden border-t border-border bg-secondary/40">
      <div className="mx-auto max-w-7xl px-6 py-20 md:py-20 lg:px-10">
        <div className="mb-12 flex items-end justify-between gap-6">
          <div className="flex flex-col gap-2">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
              Work Experiences
            </p>
            <h2 className="font-heading text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
              Products built across fintech, crypto, and AI.
            </h2>
            <p className="max-w-2xl text-pretty leading-relaxed text-muted-foreground">
              A closer look at the products, the problems they faced, and the
              outcomes the design work drove.
            </p>
          </div>
          <div className="hidden shrink-0 items-center gap-2 sm:flex">
            <button
              type="button"
              aria-label="Previous"
              onClick={() => scrollByCard(-1)}
              className="flex size-10 items-center justify-center rounded-full border border-border bg-card text-foreground transition-colors hover:bg-secondary"
            >
              <ChevronLeft className="size-5" />
            </button>
            <button
              type="button"
              aria-label="Next"
              onClick={() => scrollByCard(1)}
              className="flex size-10 items-center justify-center rounded-full border border-border bg-card text-foreground transition-colors hover:bg-secondary"
            >
              <ChevronRight className="size-5" />
            </button>
          </div>
        </div>
      </div>

      <div
        ref={scrollerRef}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocusCapture={() => setPaused(true)}
        onBlurCapture={() => setPaused(false)}
        className="hide-scrollbar flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-smooth px-6 pb-4 lg:px-10"
      >
        {/* leading spacer so first card aligns with content edge on large screens */}
        <div
          aria-hidden
          className="hidden shrink-0 lg:block"
          style={{ width: 'max(0px, calc((100vw - 80rem) / 2))' }}
        />
        {projects.map((project) => (
          <article
            key={project.id}
            data-card
            className="flex w-[600px] shrink-0 snap-start flex-col overflow-hidden rounded-2xl border border-border bg-card sm:w-[680px]"
          >
            <div className="relative aspect-[16/9] w-full shrink-0 overflow-hidden bg-secondary">
              <Image
                src={project.image || '/placeholder.svg'}
                alt={`${project.company} project visual`}
                fill
                sizes="560px"
                className="object-cover"
              />
            </div>

            <div className="flex flex-1 flex-col px-6 py-6">
              <div className="flex items-baseline justify-between gap-3">
                <h3 className="font-heading text-lg font-bold tracking-tight text-foreground">
                  {project.company}
                </h3>
                <span className="shrink-0 text-xs text-muted-foreground">
                  {project.year}
                </span>
              </div>

              <span className="mt-3 inline-flex w-fit rounded-full bg-secondary px-3 py-1 text-[11px] font-medium uppercase tracking-wide text-secondary-foreground">
                {project.title}
              </span>

              <p className="mt-4 text-pretty text-sm font-medium leading-relaxed text-foreground">
                {project.oneLiner}
              </p>

              <div className="mt-4 space-y-2 text-sm leading-relaxed">
                <p className="text-muted-foreground">
                  <span className="font-medium text-foreground/70">
                    Challenge —{' '}
                  </span>
                  {project.challenge}
                </p>
                <p className="text-muted-foreground">
                  <span className="font-medium text-foreground/70">
                    Solution —{' '}
                  </span>
                  {project.solution}
                </p>
              </div>

              <div className="mt-6 flex flex-wrap gap-x-6 gap-y-4">
                {project.stats.map((stat) => (
                  <div key={stat.label} className="max-w-[150px]">
                    <p className="font-heading text-xl font-bold leading-none text-foreground">
                      {stat.value}
                    </p>
                    <p className="mt-1.5 text-xs leading-snug text-muted-foreground">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-auto flex flex-wrap gap-2 pt-6">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-border px-2.5 py-1 text-[11px] font-medium text-muted-foreground"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </article>
        ))}
        {/* trailing spacer */}
        <div aria-hidden className="w-2 shrink-0" />
      </div>
    </section>
  )
}
