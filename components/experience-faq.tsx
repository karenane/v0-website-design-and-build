'use client'

import { useEffect, useRef, useState } from 'react'
import { Plus } from 'lucide-react'
import { earlierWork, type WorkProject } from '@/lib/site-data'

// Most recent → oldest. (Reverse of the old carousel order.)
const ORDER = ['gooddeeds', 'andela', 'invygo', 'bundle', 'kuda', 'punterclash']

const projects = ORDER.map((id) =>
  earlierWork.find((p) => p.id === id),
).filter((p): p is WorkProject => Boolean(p))

function ExperienceItem({
  project,
  isOpen,
  onToggle,
}: {
  project: WorkProject
  isOpen: boolean
  onToggle: () => void
}) {
  const contentRef = useRef<HTMLDivElement>(null)
  const [height, setHeight] = useState(0)

  // Animate to the measured content height (and back to 0), re-measuring on
  // resize so wrapped text always gets the room it needs.
  useEffect(() => {
    const el = contentRef.current
    if (!el) return
    const measure = () => setHeight(isOpen ? el.scrollHeight : 0)
    measure()
    if (!isOpen) return
    window.addEventListener('resize', measure)
    return () => window.removeEventListener('resize', measure)
  }, [isOpen])

  return (
    <div className="border-b border-dashed border-border">
      <h3>
        <button
          type="button"
          onClick={onToggle}
          aria-expanded={isOpen}
          aria-controls={`exp-panel-${project.id}`}
          id={`exp-trigger-${project.id}`}
          className="group flex w-full items-center justify-between gap-6 py-6 text-left"
        >
          <span className="flex flex-col gap-1">
            <span className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <span className="font-heading text-lg font-bold tracking-tight text-foreground transition-colors group-hover:text-highlight md:text-xl">
                {project.company}
              </span>
              <span className="font-mono text-xs text-muted-foreground">
                {project.year}
              </span>
            </span>
            <span className="text-sm text-muted-foreground">
              {project.title}
            </span>
          </span>
          <Plus
            aria-hidden
            className={`size-5 shrink-0 text-muted-foreground transition-all duration-300 group-hover:text-highlight ${
              isOpen ? 'rotate-45' : ''
            }`}
          />
        </button>
      </h3>

      <div
        id={`exp-panel-${project.id}`}
        role="region"
        aria-labelledby={`exp-trigger-${project.id}`}
        style={{ height }}
        className="overflow-hidden transition-[height] duration-300 ease-out motion-reduce:transition-none"
      >
        <div
          ref={contentRef}
          className={`pb-8 pr-1 transition-opacity duration-300 ${
            isOpen ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <p className="text-pretty text-base leading-relaxed text-foreground">
            {project.oneLiner}
          </p>

          <div className="mt-6 grid gap-x-8 gap-y-5 sm:grid-cols-2">
            <div>
              <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
                Challenge
              </p>
              <p className="mt-2 text-[15px] leading-relaxed text-muted-foreground">
                {project.challenge}
              </p>
            </div>
            <div>
              <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
                Solution
              </p>
              <p className="mt-2 text-[15px] leading-relaxed text-muted-foreground">
                {project.solution}
              </p>
            </div>
          </div>

          <div className="mt-7 flex flex-wrap gap-x-10 gap-y-4 border-t border-dashed border-border pt-5">
            {project.stats.map((stat) => (
              <p
                key={stat.label}
                className="max-w-[200px] text-sm leading-snug text-muted-foreground"
              >
                <span className="font-heading text-lg font-bold text-foreground">
                  {stat.value}
                </span>{' '}
                {stat.label}
              </p>
            ))}
          </div>

          {project.tags?.length ? (
            <p className="mt-6 font-mono text-xs uppercase tracking-wider text-muted-foreground/70">
              {project.tags.join('  ·  ')}
            </p>
          ) : null}
        </div>
      </div>
    </div>
  )
}

export function ExperienceFaq() {
  const [openId, setOpenId] = useState<string | null>(null)

  return (
    <section className="border-t border-border bg-secondary/40 py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6 lg:px-10">
        <div className="grid gap-x-12 gap-y-10 lg:grid-cols-12">
          {/* Title block — sticky beside the list on desktop */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 lg:self-start">
            <p className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-highlight">
              Work Experiences
            </p>
            <h2 className="mt-4 text-balance font-heading text-3xl font-bold leading-[1.1] tracking-tight text-foreground md:text-4xl">
              Products built across fintech, crypto, e-commerce and SaaS
              enterprises.
            </h2>
            <p className="mt-5 max-w-md text-pretty leading-relaxed text-muted-foreground">
              A closer look at the products, the problems they faced, and the
              outcomes the design work drove. Tap any role to read the full
              story.
            </p>
          </div>

          {/* Accordion */}
          <div className="lg:col-span-7">
            <div className="border-t border-dashed border-border">
              {projects.map((project) => (
                <ExperienceItem
                  key={project.id}
                  project={project}
                  isOpen={openId === project.id}
                  onToggle={() =>
                    setOpenId(openId === project.id ? null : project.id)
                  }
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
