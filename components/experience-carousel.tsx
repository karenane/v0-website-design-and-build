'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { earlierWork } from '@/lib/site-data'

const ORDER = ['punterclash', 'kuda', 'bundle', 'invygo', 'andela', 'gooddeeds']

/* Company logos stand in for the company name on each card. Heights are
   tuned per asset so every mark reads at the same optical size as the
   Binance one (binance.png carries baked-in padding; the full-bleed
   wordmarks don't). Good Deeds has no logo asset, so its card falls back
   to a text name. bundle.png is a broken crop, so the merged card leads
   with the Binance mark. */
const LOGOS: Record<string, { src: string; name: string; size: string }[]> = {
  punterclash: [
    { src: '/logos/punterclash.png', name: 'PunterClash', size: 'h-9' },
  ],
  kuda: [{ src: '/logos/kuda.png', name: 'Kuda', size: 'h-7' }],
  bundle: [{ src: '/logos/binance.png', name: 'Bundle × Binance', size: 'h-12' }],
  andela: [{ src: '/logos/andela.png', name: 'Andela', size: 'h-8' }],
  invygo: [{ src: '/logos/invygo.png', name: 'Invygo', size: 'h-8' }],
}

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
      <div className="mx-auto max-w-7xl px-6 pb-12 pt-20 md:pb-14 md:pt-24 lg:px-10">
        <div className="flex items-end justify-between gap-6">
          <div className="flex flex-col gap-2">
            <p className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-highlight">
              Work Experiences
            </p>
            <h2 className="font-heading text-3xl font-bold tracking-tight text-foreground md:text-4xl">
              Products built across fintech, crypto, e-commerce and SAAS
              Enterprises.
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
        className="hide-scrollbar flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-smooth px-6 pb-20 md:pb-24 lg:px-10"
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
            className="flex w-[400px] shrink-0 snap-start flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-sm sm:w-[460px]"
          >
            <div className="flex flex-1 flex-col px-6 py-6">
              {LOGOS[project.id] ? (
                <div className="flex h-12 items-center justify-between gap-3">
                  <h3 className="flex items-center gap-3">
                    {LOGOS[project.id].map((logo) => (
                      <Image
                        key={logo.src}
                        src={logo.src}
                        alt={`${logo.name} logo`}
                        width={200}
                        height={60}
                        className={`${logo.size} w-auto max-w-[210px] object-contain dark:rounded-md dark:bg-primary dark:p-1`}
                      />
                    ))}
                    <span className="sr-only">{project.company}</span>
                  </h3>
                  <span className="shrink-0 text-xs text-muted-foreground">
                    {project.year}
                  </span>
                </div>
              ) : (
                <div className="flex h-12 items-center justify-between gap-3">
                  <h3 className="font-heading text-2xl font-bold tracking-tight text-foreground">
                    {project.company}
                  </h3>
                  <span className="shrink-0 text-xs text-muted-foreground">
                    {project.year}
                  </span>
                </div>
              )}

              <div className="mt-4 flex flex-wrap items-center gap-2">
                <span className="inline-flex w-fit rounded-full border border-[var(--highlight)]/40 bg-[var(--highlight)]/10 px-3 py-1 text-[11px] font-medium uppercase tracking-wide text-[var(--highlight)]">
                  {project.title}
                </span>
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-[var(--highlight)]/40 bg-[var(--highlight)]/10 px-2.5 py-1 text-[11px] font-medium text-[var(--highlight)]"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <p className="mt-4 text-pretty text-sm font-medium leading-relaxed text-foreground">
                {project.oneLiner}
              </p>

              <div className="mt-5 grid grid-cols-2 gap-3">
                <div className="rounded-xl border border-border bg-secondary/40 p-4">
                  <p className="text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
                    Challenge
                  </p>
                  <p className="mt-2 text-[13px] leading-relaxed text-muted-foreground">
                    {project.challenge}
                  </p>
                </div>
                <div className="rounded-xl border border-border bg-secondary/40 p-4">
                  <p className="text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
                    Solution
                  </p>
                  <p className="mt-2 text-[13px] leading-relaxed text-muted-foreground">
                    {project.solution}
                  </p>
                </div>
              </div>

              <div className="mt-auto flex flex-wrap gap-x-6 gap-y-4 pt-6">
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
            </div>
          </article>
        ))}
        {/* trailing spacer */}
        <div aria-hidden className="w-2 shrink-0" />
      </div>
    </section>
  )
}
