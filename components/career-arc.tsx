'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'

type Certificate = { title: string; year: string }

const certificates: Certificate[] = [
  { title: 'Master Digital Product Design: UX Research & UI Design', year: '2020' },
  { title: 'Product Masterclass: How to Build Digital Products', year: '2020' },
  { title: "IDF User Experience: The Beginner's Guide", year: '2021' },
  { title: 'Google Professional UX Certificate', year: '2022' },
  { title: 'Google Cloud: Introduction to Generative AI & ML', year: '2024' },
]

function Panel({
  index,
  children,
  className = '',
}: {
  index: number
  children: React.ReactNode
  className?: string
}) {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.15 },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${index * 140}ms` }}
      className={`transition-all duration-700 ease-out ${
        visible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
      } ${className}`}
    >
      {children}
    </div>
  )
}

export function CareerArc() {
  return (
    <section className="border-t border-border bg-background py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6 lg:px-10">
        <div className="max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-highlight">
            Career Arc
          </p>
          <h2 className="mt-4 text-balance font-heading text-3xl font-bold tracking-tight text-foreground md:text-4xl">
            How the systems thinker got here.
          </h2>
        </div>

        <div className="mt-14 flex flex-col gap-6">
          {/* Panel 1 — Work Life */}
          <Panel index={0}>
            <article className="rounded-2xl border border-border bg-card p-7 lg:p-10">
              <div className="grid grid-cols-1 gap-8 lg:grid-cols-[200px_1fr]">
                <div>
                  <p className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-muted-foreground">
                    Chapter 01
                  </p>
                  <h3 className="mt-3 font-heading text-2xl font-bold tracking-tight text-foreground">
                    Work Life
                  </h3>
                </div>
                <div>
                  <p className="text-pretty leading-relaxed text-foreground/90">
                    I build products at the intersection of systems thinking,
                    strategy, product, and design. My background is in scaling
                    tech products for over 15 million users across West Africa,
                    the Middle East, and North America: financial
                    institutions, crypto, automotive, e-commerce, and AI.
                  </p>
                  <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">
                    From 2020 onward, I layered that with continuous product and
                    design training in UX research, interaction design, design
                    thinking, product strategy, AI/ML, building the practice
                    alongside the career.
                  </p>

                  <ul className="mt-8 flex flex-col divide-y divide-border border-t border-border">
                    {certificates.map((c) => (
                      <li
                        key={c.title}
                        className="flex items-baseline justify-between gap-6 py-3.5"
                      >
                        <span className="text-pretty text-sm font-medium leading-snug text-foreground">
                          {c.title}
                        </span>
                        <span className="shrink-0 font-mono text-xs text-muted-foreground">
                          {c.year}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>
          </Panel>

          {/* Panel 2 — Education */}
          <Panel index={1}>
            <article className="rounded-2xl border border-border bg-card p-7 lg:p-10">
              <div className="grid grid-cols-1 gap-8 lg:grid-cols-[200px_1fr]">
                <div>
                  <p className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-muted-foreground">
                    Chapter 02
                  </p>
                  <h3 className="mt-3 font-heading text-2xl font-bold tracking-tight text-foreground">
                    Education
                  </h3>
                </div>
                <div>
                  <p className="text-pretty leading-relaxed text-foreground/90">
                    B.Sc. Political Science, University of Ibadan. The foundation, understanding how systems fail before learning how to build better ones.
                  </p>
                  <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">
                    In late 2025, I went through the Harvard Kennedy School and
                    Harvard Business School joint degree application process. The
                    research it demanded (stress-testing ideas about
                    governance, political economy, and institutional design) became the intellectual foundation for Tarié. The
                    application didn&apos;t produce a degree. It produced a
                    company.
                  </p>
                </div>
              </div>
            </article>
          </Panel>

          {/* Panel 3 — Current (most prominent) */}
          <Panel index={2}>
            {/* Inverted callout — dark in light mode, terracotta in dark mode
                (matches the standardised "image 4" treatment: Tarié → The Bet,
                Ventures → How they fit together). Dark-mode fill uses the DEEPER
                terracotta #b25533 (not the lighter --highlight #e08b5f) so white
                text clears WCAG AA contrast. */}
            <article className="overflow-hidden rounded-2xl border border-foreground bg-foreground p-8 text-background lg:p-12 dark:border-[#b25533] dark:bg-[#b25533] dark:text-white">
              <div className="grid grid-cols-1 gap-8 lg:grid-cols-[200px_1fr]">
                <div>
                  <p className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-background/60 dark:text-white/80">
                    Chapter 03 · Now
                  </p>
                  <h3 className="mt-3 font-heading text-3xl font-bold tracking-tight lg:text-4xl">
                    Current
                  </h3>
                </div>
                <div>
                  <p className="text-balance font-heading text-xl font-bold leading-snug tracking-tight lg:text-2xl">
                    Founder &amp; CEO, Tarié — Africa&apos;s first{' '}
                    <span className="whitespace-nowrap">AI-powered</span>{' '}
                    governance intelligence infrastructure.
                  </p>
                  <p className="mt-5 text-pretty leading-relaxed text-background/80 dark:text-white">
                    I started it after asking a question nobody in Nigeria had
                    answered yet: what would governance look like if it was
                    actually designed for the people inside it? That question
                    became a two-sided platform: a citizen-facing app and an
                    AI-powered government intelligence dashboard, built from
                    zero.
                  </p>
                  <p className="mt-4 text-pretty leading-relaxed text-background/80 dark:text-white">
                    Building Tarié is, by definition, changemaking.
                    Nigeria&apos;s governance architecture is over 70 years old: inherited, colonial, and never redesigned. Tarié is the
                    first serious attempt to change that at a systems level.
                    That&apos;s not a vision statement. That&apos;s the actual
                    work.
                  </p>
                  <Link
                    href="/tarie"
                    className="mt-8 inline-flex items-center justify-center rounded-full bg-background px-7 py-3.5 text-sm font-medium text-foreground transition-opacity hover:opacity-90"
                  >
                    Learn more about Tarié
                  </Link>
                </div>
              </div>
            </article>
          </Panel>
        </div>
      </div>
    </section>
  )
}
