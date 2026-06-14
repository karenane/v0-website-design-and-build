'use client'

import React, { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Play, Pause, ChevronLeft, ChevronRight } from 'lucide-react'
import { TariePipelineFlow } from '@/components/tarie-pipeline'
import { DashboardStack } from '@/components/dashboard-stack'

/* ─── Fade-in animation hook ─────────────────────────────────────────────── */
function useFadeIn() {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.style.opacity = '1'
          el.style.transform = 'translateY(0)'
          observer.disconnect()
        }
      },
      { threshold: 0.12 },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])
  return ref
}

/* ─── Counting stat hook ─────────────────────────────────────────────────── */
function useCountUp(target: number, duration = 1500) {
  const ref = useRef<HTMLSpanElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    let started = false
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started) {
          started = true
          const start = performance.now()
          const tick = (now: number) => {
            const progress = Math.min((now - start) / duration, 1)
            const eased = 1 - Math.pow(1 - progress, 3)
            el.textContent = Math.round(eased * target).toLocaleString()
            if (progress < 1) requestAnimationFrame(tick)
          }
          requestAnimationFrame(tick)
          observer.disconnect()
        }
      },
      { threshold: 0.3 },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [target, duration])
  return ref
}

/* ─── Layout + animation wrappers ────────────────────────────────────────── */
function Container({
  children,
  className = '',
}: {
  children: React.ReactNode
  className?: string
}) {
  return (
    <div className={`max-w-6xl mx-auto px-6 lg:px-10 ${className}`}>
      {children}
    </div>
  )
}

function Fade({
  children,
  className = '',
}: {
  children: React.ReactNode
  className?: string
}) {
  const ref = useFadeIn()
  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: 0,
        transform: 'translateY(24px)',
        transition: 'opacity 0.7s ease, transform 0.7s ease',
      }}
    >
      {children}
    </div>
  )
}

function AnimatedStat({
  value,
  suffix,
  label,
}: {
  value: number
  suffix?: string
  label: string
}) {
  const numRef = useCountUp(value)
  return (
    <div>
      <p className="text-3xl md:text-4xl font-extrabold tracking-tight text-neutral-900 dark:text-white">
        <span ref={numRef}>0</span>
        {suffix}
      </p>
      <p className="mt-2 text-xs text-neutral-500 dark:text-zinc-400 font-medium">{label}</p>
    </div>
  )
}

/* ─── Main export ────────────────────────────────────────────────────────── */
export function TariePageContent() {
  return (
    <>

      {/* ── SECTION 1: OVERVIEW ─────────────────────────────────────── */}
      <section id="overview">
        {/* Product demo leads the case study — multi-clip carousel in a desktop frame, within the page margin */}
        <HeroCarousel />

        {/* Dark centered statement — deep warm espresso band (on-palette, no green) */}
        <div className="py-20 md:py-28 bg-[#1F1813]">
          <div className="max-w-[620px] mx-auto px-6 md:px-8 text-center">
            <p className="text-[#E08B5F] font-mono text-[11px] font-bold tracking-[0.22em] uppercase mb-7">
              Overview
            </p>
            <h2 className="text-[1.85rem] md:text-4xl lg:text-[2.75rem] font-bold
                           text-[#F5F0E8] leading-[1.1] tracking-tight mb-8">
              Africa&apos;s first AI-powered governance intelligence infrastructure.
            </h2>
            <p className="text-[15px] md:text-base text-[#C7BBAE] leading-[1.75]">
              AI isn&apos;t a feature — it&apos;s built into the system. Through modernizing governance
              infrastructure, over 200 million people can have direct, modernized channels to
              influence policies that affect their everyday lives — propose, track, and verify
              development projects for their communities, and communicate with their elected
              government officials through the Tarié Governance OS.
            </p>
          </div>
        </div>
      </section>

      {/* ── SECTION 2: PROBLEM STATEMENT ────────────────────────────── */}
      <section id="problem" className="py-24 md:py-32">
        <Container>
          <Fade>
            <p className="text-xs font-bold uppercase tracking-[0.15em] text-neutral-500 dark:text-zinc-400">
              The Problem
            </p>
          </Fade>
          <Fade className="mt-8">
            <blockquote className="border-l-4 border-[var(--highlight)] pl-6
                                   text-2xl italic text-neutral-900 dark:text-white md:text-3xl
                                   leading-snug max-w-3xl">
              &ldquo;How can Africans move past the aftermath of colonialism and design governance
              systems that work for everyone inside them?&rdquo;
            </blockquote>
          </Fade>

          {/* Nigeria scale stats — lives in the Problem section */}
          <Fade className="mt-12">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 bg-white dark:bg-zinc-900/50
                            border border-[#E5E5E0] dark:border-zinc-800/80 rounded-2xl p-8 max-w-4xl">
              <AnimatedStat value={240} suffix="M+" label="Nigeria's population" />
              <AnimatedStat value={774} label="Local Government Areas" />
              <AnimatedStat value={35} suffix="%" label="Population under 35" />
              <AnimatedStat value={8809} label="Wards across Nigeria" />
            </div>
          </Fade>

          <Fade className="mt-12">
            <div className="space-y-6 text-lg leading-[1.75] text-[#1A1A1A] dark:text-gray-100 max-w-3xl">
              <p>
                Nigeria&apos;s democratic institutions are failing — not because of bad leaders alone,
                but because the infrastructure connecting citizens to governance was never built.
                Inherited from a colonial era designed for extraction, not participation, this gap
                has persisted across administrations, parties, and decades. The problem is
                structural and systemic. So is our solution.
              </p>
              <p>
                Growing up in Niger Delta — the oil capital of Nigeria, yet one of its most
                underdeveloped regions — I saw firsthand how the distance between a local
                community&apos;s needs and a federal policy office isn&apos;t just miles. It&apos;s a complete
                absence of functional infrastructure.
              </p>
            </div>
          </Fade>
        </Container>
      </section>

      {/* ── SECTION 3: THE SYSTEMS PROBLEM ──────────────────────────── */}
      <section id="systems-problem" className="py-24 md:py-32 border-t border-[#E5E5E0] dark:border-zinc-800">
        <Container>
          <Fade>
            <p className="text-xs font-bold uppercase tracking-[0.15em] text-neutral-500 dark:text-zinc-400">
              The Systems Problem
            </p>
            <h2 className="mt-4 text-3xl font-bold leading-[1.2] text-[#1A1A1A] dark:text-white md:text-4xl max-w-3xl">
              A democracy that functions at the top — and is inaudible at the bottom.
            </h2>
          </Fade>

          <Fade className="mt-12">
            <div className="space-y-6 text-lg leading-[1.75] text-[#1A1A1A] dark:text-gray-100 max-w-3xl">
              <p>
                All founding principles of democracy share the same belief: that it requires a
                system guaranteeing the people the right to freely determine their own destiny.
                In Nigeria — Africa&apos;s largest democracy with over 240 million people — this
                promise has not been translated into infrastructure that bridges citizens and
                their government at any meaningful scale.
              </p>
              <p>
                Nigeria&apos;s governance framework was inherited from a colonial administration and
                remains fundamentally unchanged from colonial-era systems established over 80
                years ago — a system deliberately designed to control populations and extract
                resources, not to serve them or hear them.
              </p>
              <p>
                In the decades since independence, political systems have changed hands
                repeatedly, but the underlying architecture has remained largely unchanged. There
                is still no standardized, accessible channel through which citizens can report
                failures, propose solutions, or hold institutions accountable across geographic
                and administrative boundaries.
              </p>
              <p>
                This structural silence has consequences. With a population exceeding 240 million
                — the majority of whom are under 35, digitally connected, and increasingly
                politically aware — the absence of functional participation infrastructure has
                become a profound source of civic disengagement and institutional illegitimacy.
              </p>
            </div>
          </Fade>

          <div className="mt-16 grid gap-12 md:grid-cols-2">
            <Fade>
              <div className="border-t border-[#E5E5E0] dark:border-zinc-800 pt-12 h-full">
                <p className="text-xs font-bold uppercase tracking-[0.1em] text-[#888] dark:text-zinc-400">
                  The Citizen Problem
                </p>
                <div className="mt-6 space-y-4 text-lg leading-[1.75] text-[#1A1A1A] dark:text-gray-100">
                  <p>
                    While technology has transformed how citizens communicate, work, and access
                    services globally, the architecture linking citizens to their government
                    persists largely untouched. Young Nigerians organize online, access
                    information instantly, and report injustices on social media — yet none of
                    these tools connect them to the institutions responsible for their
                    communities&apos; futures.
                  </p>
                  <p>
                    Young Nigerians organize online, protest on streets, and share evidence of
                    governance failure across social media. But none of that energy feeds back
                    into the institutions responsible for change. It evaporates. The frustration
                    accumulates. The cycle repeats.
                  </p>
                </div>
              </div>
            </Fade>
            <Fade>
              <div className="border-t border-[#E5E5E0] dark:border-zinc-800 pt-12 h-full">
                <p className="text-xs font-bold uppercase tracking-[0.1em] text-[#888] dark:text-zinc-400">
                  The Officials Problem
                </p>
                <p className="mt-6 text-lg leading-[1.75] text-[#1A1A1A] dark:text-gray-100">
                  Government officials operate within inherited frameworks they were born into —
                  never trained to interrogate or improve them. This isn&apos;t an indictment of
                  individuals. It&apos;s an indictment of systems we haven&apos;t invested in. Reimagining
                  the system with the goal of building modern tools enables government officials
                  to run operational services faster, efficiently, and meet modern expectations
                  of what a proactive government looks like.
                </p>
              </div>
            </Fade>
          </div>

        </Container>

        {/* Full-bleed band — same treatment as the Overview statement */}
        <Fade className="mt-20 md:mt-24">
          <div className="py-20 md:py-28 bg-[#1F1813]">
            <div className="max-w-[620px] mx-auto px-6 md:px-8 text-center">
              <p className="text-[#E08B5F] font-mono text-[11px] font-bold tracking-[0.22em] uppercase mb-7">
                The Result and Current State of Governance in Africa
              </p>
              <h3 className="text-[1.6rem] md:text-3xl lg:text-[2.25rem] font-bold
                             text-[#F5F0E8] leading-[1.15] tracking-tight mb-8">
                This structural misalignment ensures that even well-intentioned policies fail
                because the connective tissue between the state and its people is severed —
                doesn&apos;t exist.
              </h3>
              <p className="text-[15px] md:text-base text-[#C7BBAE] leading-[1.75]">
                Nigeria&apos;s declining voter turnout, widespread civic disengagement among youth,
                and the persistence of corruption despite repeated anti-corruption campaigns
                all point to the same diagnosis: citizens have no reliable infrastructure for
                participation, and government has no reliable infrastructure for direct
                communications. Institutions that citizens cannot reach, cannot influence, and
                cannot hold accountable are institutions that lose trust — and eventually,
                legitimacy altogether.
              </p>
            </div>
          </div>
        </Fade>
      </section>

      {/* ── SECTION 4: THE INNOVATION ───────────────────────────────── */}
      <section id="innovation" className="py-24 md:py-32 border-t border-[#E5E5E0] dark:border-zinc-800">
        <Container>
          <Fade>
            <p className="text-xs font-bold uppercase tracking-[0.15em] text-neutral-500 dark:text-zinc-400">
              The Innovation
            </p>
            <h2 className="mt-4 text-3xl font-bold leading-[1.2] text-[#1A1A1A] dark:text-white md:text-4xl max-w-3xl">
              Fixing the root cause by building the layer that was never built.
            </h2>
          </Fade>

          <Fade className="mt-10">
            <p className="text-lg leading-[1.75] text-[#1A1A1A] dark:text-gray-100 max-w-3xl">
              Tarié Governance OS is building the first locally-designed unified governance
              operating system — a Governance Intelligence layer for government agencies and
              officials, and a Governance Participation layer for citizens. Our Citizen
              Engagement Platform gives every Nigerian — regardless of literacy level, geography,
              or income — a direct, structured channel to report issues, propose development
              projects, track government accountability, and contribute their voices to the
              decisions that shape their lives.
            </p>
          </Fade>

          {/* How It Works — horizontal pipeline, merged into this section */}
          <Fade className="mt-14">
            <TariePipelineFlow />
          </Fade>

          {/* Two-layer diagram */}
          <Fade className="mt-16">
            <div className="grid md:grid-cols-[1fr_auto_1fr] gap-0 items-stretch rounded-2xl overflow-hidden border border-[#E5E5E0] dark:border-zinc-800">
              {/* Citizen Layer */}
              <div className="bg-white dark:bg-zinc-900/50 p-8 md:p-10">
                <h3 className="text-sm font-bold uppercase tracking-[0.15em] text-neutral-900 dark:text-white mb-6">
                  Citizen Layer
                </h3>
                <ul className="space-y-3">
                  {[
                    'Report public service failures',
                    'Propose community development projects',
                    'Track government accountability',
                    'Communicate with elected officials',
                  ].map((f) => (
                    <li key={f} className="flex gap-3 text-[#1A1A1A] dark:text-gray-100">
                      <span className="text-[var(--highlight)] mt-0.5">→</span>
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Bridge */}
              <div className="flex items-center justify-center bg-[var(--highlight)] px-6 py-8 md:py-0">
                <div className="flex flex-col items-center gap-2 text-white">
                  <span className="text-2xl">⇌</span>
                  <span
                    className="text-[10px] uppercase tracking-widest font-bold text-center leading-tight"
                    style={{ writingMode: 'vertical-rl' }}
                  >
                    Tarié OS
                  </span>
                </div>
              </div>

              {/* Government Layer */}
              <div className="bg-[#1F1813] p-8 md:p-10">
                <h3 className="text-sm font-bold uppercase tracking-[0.15em] text-white mb-6">
                  Government Intelligence Layer
                </h3>
                <ul className="space-y-3">
                  {[
                    'Real-time civic signal synthesis',
                    'AI-prioritised issue escalation',
                    'LGA zone health mapping',
                    'Role-specific intelligence feeds',
                  ].map((f) => (
                    <li key={f} className="flex gap-3 text-neutral-300">
                      <span className="text-[var(--highlight)] mt-0.5">→</span>
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Fade>
        </Container>
      </section>

      {/* ── SECTION 5: THE BET ──────────────────────────────────────── */}
      <section id="the-bet" className="py-24 md:py-32 border-t border-[#E5E5E0] dark:border-zinc-800">
        <Container>
          <Fade>
            <div className="bg-[var(--highlight)] rounded-2xl p-10 md:p-16">
              <p className="text-xs font-bold uppercase tracking-[0.15em] text-white/70 mb-4">
                The Bet
              </p>
              <h2 className="text-3xl md:text-4xl font-bold text-white leading-[1.2] max-w-2xl">
                Governance is infrastructure. And infrastructure can be rebuilt.
              </h2>
              <div className="mt-8 space-y-4 text-base md:text-lg text-white/90 leading-[1.75] max-w-3xl">
                <p>
                  In 5–10 years, the data Tarié generates compounds into something unprecedented:
                  an empirical foundation for reimagining governance — designed by Africans, for
                  Africans, backed by evidence rather than ideology.
                </p>
                <p>
                  Our impact will be measured not just in downloads or active users, but in the
                  quality of civic signal generated: how many citizens are reporting, what
                  categories of public failures are most prevalent, how quickly government
                  agencies respond, and how citizen trust shifts over time.
                </p>
              </div>
            </div>
          </Fade>
        </Container>
      </section>

      {/* ── SECTION 6: THE PRODUCT (cascading dashboard stack) ─────── */}
      <section id="the-product" className="border-t border-[#E5E5E0] dark:border-zinc-800">
        <DashboardStack />
      </section>

      {/* ── SECTION 7: THE MOBILE APP ───────────────────────────────── */}
      <section id="mobile-app" className="py-24 md:py-32 border-t border-[#E5E5E0] dark:border-zinc-800 overflow-hidden">
        <Container>
          <Fade>
            <p className="text-xs font-bold uppercase tracking-[0.15em] text-neutral-500 dark:text-zinc-400">
              The Citizen App
            </p>
            <h2 className="mt-4 text-3xl font-bold leading-[1.2] text-[#1A1A1A] dark:text-white md:text-4xl">
              Governance in your pocket.
            </h2>
            <p className="mt-4 text-lg text-neutral-600 dark:text-zinc-400 max-w-2xl leading-relaxed">
              A consumer-grade civic app built for every Nigerian — regardless of literacy level,
              geography, or income. Report. Track. Engage.
            </p>
          </Fade>
        </Container>

        <Fade className="mt-16">
          <MobileAppMarquee />
        </Fade>
      </section>

      {/* ── SECTION 8: WHAT WAS BUILT ───────────────────────────────── */}
      <section id="what-was-built" className="py-24 md:py-32 border-t border-[#E5E5E0] dark:border-zinc-800">
        <Container>
          <Fade>
            <p className="text-xs font-bold uppercase tracking-[0.15em] text-neutral-500 dark:text-zinc-400">
              My Role
            </p>
            <h2 className="mt-4 text-3xl font-bold leading-[1.2] text-[#1A1A1A] dark:text-white md:text-4xl max-w-3xl">
              End-to-end, from systems thinking to shipped prototype.
            </h2>
          </Fade>

          {/* Core competencies — moved here from the hero */}
          <Fade className="mt-10">
            <div className="flex flex-wrap items-center gap-2">
              {[
                'AI for GovTech',
                'Systems Design',
                'Product Management',
                'Civic Tech',
                'Design Engineering',
                'Systems Thinking',
                'Product Marketing',
              ].map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1.5 rounded-full border border-[var(--highlight)]/40 bg-[var(--highlight)]/10 text-[var(--highlight)] text-xs font-medium whitespace-nowrap"
                >
                  {tag}
                </span>
              ))}
            </div>
          </Fade>

          <WhatWasBuiltBento />
        </Container>
      </section>

      {/* ── SECTION 9: ONGOING LEARNING ─────────────────────────────── */}
      <section id="ongoing-learning" className="py-24 md:py-32 border-t border-[#E5E5E0] dark:border-zinc-800">
        <Container>
          <Fade>
            <p className="text-xs font-bold uppercase tracking-[0.15em] text-neutral-500 dark:text-zinc-400">
              Ongoing Learning
            </p>
            <h2 className="mt-4 text-3xl font-bold leading-[1.2] text-[#1A1A1A] dark:text-white md:text-4xl">
              We&apos;re building in new territory.
            </h2>
          </Fade>
          <Fade className="mt-8">
            <p className="text-lg leading-[1.75] text-[#1A1A1A] dark:text-gray-100 max-w-3xl">
              Tarié operates in an entirely new terrain. Market positioning continues to evolve —
              acquisition will involve local channels: radio stations, billboards, social media
              influencers, and community leaders. Communication, growth, and retention strategy
              will be determined as real users engage with the product. What we know is the
              problem. The market will teach us the rest.
            </p>
          </Fade>

          <Fade className="mt-12">
            <div className="grid gap-6 sm:grid-cols-3">
              {[
                { title: 'Proposed Pilot Region', sub: 'Delta State, 25 LGAs', status: 'Active conversations', color: 'bg-[var(--highlight)]' },
                { title: 'Fundraising', sub: 'Applying to accelerators & incubators', status: 'In progress', color: 'bg-yellow-500' },
                { title: 'Elections', sub: 'Nigeria General Elections Jan/Feb 2027', status: 'Strategic window', color: 'bg-blue-500' },
              ].map((card) => (
                <div
                  key={card.title}
                  className="rounded-xl border border-[#E5E5E0] dark:border-zinc-800 bg-white dark:bg-zinc-900/50 p-6"
                >
                  <div className="flex items-center gap-2 mb-3">
                    <span className={`inline-block size-2 rounded-full ${card.color}`} />
                    <p className="text-xs font-bold uppercase tracking-[0.1em] text-[#888] dark:text-zinc-400">
                      {card.status}
                    </p>
                  </div>
                  <h3 className="text-xl font-bold text-[#1A1A1A] dark:text-white">{card.title}</h3>
                  <p className="mt-2 text-sm text-[#666] dark:text-zinc-400">{card.sub}</p>
                </div>
              ))}
            </div>
          </Fade>
        </Container>
      </section>

      {/* ── FOOTER NAVIGATION ───────────────────────────────────────── */}
      <Container>
        <div className="py-16 border-t border-neutral-200 dark:border-zinc-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <Link
            href="/work"
            className="text-sm font-semibold text-neutral-500 hover:text-neutral-950 dark:hover:text-white transition-colors uppercase tracking-widest"
          >
            ← Back to Work
          </Link>
          <Link
            href="/work/comms"
            className="group inline-flex flex-col items-end gap-1 text-right"
          >
            <span className="text-xs uppercase font-bold tracking-widest text-neutral-400 dark:text-zinc-500">
              Next Project
            </span>
            <span className="text-2xl font-bold text-neutral-950 dark:text-white group-hover:text-[var(--highlight)] transition-colors">
              COMMS →
            </span>
          </Link>
        </div>
      </Container>

      {/* Shared keyframes for the marquee + floating chips */}
      <style>{`
        @keyframes tarie-marquee {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
        .tarie-marquee-track {
          animation: tarie-marquee 55s linear infinite;
        }
        .tarie-marquee-track:hover {
          animation-play-state: paused;
        }
        @keyframes tarie-float {
          from { transform: translateY(5px); }
          to { transform: translateY(-7px); }
        }
        .tarie-float {
          animation: tarie-float 5s ease-in-out infinite alternate;
        }
        @media (prefers-reduced-motion: reduce) {
          .tarie-marquee-track, .tarie-float { animation: none !important; }
        }
      `}</style>

    </>
  )
}

/* ─── Hero product demo — multi-clip carousel in a desktop browser frame ───── */
const heroClips = [
  {
    src: '/tarie-governance-overview.mp4',
    poster: '/images/Overview_Governance%20Intelligence.png',
    label: 'Governance Intelligence',
  },
  {
    src: '/tarie-intelligence.mp4',
    poster: '/images/Intelligence%20_%20AI%20Analyst.png',
    label: 'AI Analyst',
  },
  {
    src: '/tarie-product-tour.mp4',
    poster: '/images/Citizens%20Reports.png',
    label: 'Citizen Reports & Projects',
  },
]

/* Each slide dwells ~7s before auto-advancing; clips loop so none freeze. */
const CLIP_DWELL_MS = 7000

function HeroCarousel() {
  const [current, setCurrent] = useState(0)
  const [playing, setPlaying] = useState(true)
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([])

  const go = (next: number) => {
    const count = heroClips.length
    setCurrent(((next % count) + count) % count)
  }

  /* Play the active clip from its start; pause + rewind the rest. */
  useEffect(() => {
    videoRefs.current.forEach((v, i) => {
      if (!v) return
      if (i === current) {
        if (playing) {
          try {
            v.currentTime = 0
          } catch {}
          void v.play()
        }
      } else {
        v.pause()
        try {
          v.currentTime = 0
        } catch {}
      }
    })
  }, [current, playing])

  /* Auto-advance while playing — paused state stops the cycle. */
  useEffect(() => {
    if (!playing) return
    const t = setTimeout(() => go(current + 1), CLIP_DWELL_MS)
    return () => clearTimeout(t)
  }, [current, playing])

  const toggle = () => {
    const v = videoRefs.current[current]
    if (playing) {
      v?.pause()
      setPlaying(false)
    } else {
      void v?.play()
      setPlaying(true)
    }
  }

  return (
    <Container className="my-10 md:my-14">
      <div className="overflow-hidden rounded-xl border border-[#E5E5E0] bg-white shadow-2xl dark:border-zinc-800 dark:bg-zinc-900 md:rounded-2xl">
        {/* Title bar — desktop window chrome */}
        <div className="flex items-center gap-2 border-b border-[#E5E5E0] bg-neutral-100/80 px-4 py-3 dark:border-zinc-800 dark:bg-zinc-900/80">
          <span className="size-3 rounded-full bg-neutral-300 dark:bg-zinc-700" />
          <span className="size-3 rounded-full bg-neutral-300 dark:bg-zinc-700" />
          <span className="size-3 rounded-full bg-neutral-300 dark:bg-zinc-700" />
          <div className="ml-3 flex-1">
            <div className="mx-auto w-fit max-w-full rounded-md bg-white px-3 py-1 font-mono text-[11px] text-neutral-500 ring-1 ring-black/5 dark:bg-zinc-800 dark:text-zinc-400 dark:ring-white/5">
              app.tarie.org
            </div>
          </div>
        </div>

        {/* Video stage — stacked clips crossfade, controls overlay */}
        <div
          className="group relative bg-black"
          style={{ aspectRatio: '16 / 9' }}
          role="group"
          aria-roledescription="carousel"
          aria-label="Tarié product demo clips"
        >
          {heroClips.map((clip, i) => (
            <video
              key={clip.src}
              ref={(el) => {
                videoRefs.current[i] = el
              }}
              className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${
                i === current ? 'opacity-100' : 'opacity-0'
              }`}
              src={clip.src}
              poster={clip.poster}
              muted
              loop
              playsInline
              preload={i === current ? 'auto' : 'none'}
              aria-hidden={i === current ? undefined : true}
            />
          ))}

          {/* Full-stage play/pause toggle — sits beneath the arrows & dots */}
          <button
            type="button"
            onClick={toggle}
            aria-label={playing ? 'Pause' : 'Play'}
            className="absolute inset-0 z-10 flex items-center justify-center"
          >
            <span className="flex size-14 items-center justify-center rounded-full bg-black/40 text-white ring-1 ring-white/30 backdrop-blur-sm transition-all duration-300 group-hover:scale-105 group-hover:bg-black/55">
              {playing ? (
                <Pause className="size-6" />
              ) : (
                <Play className="size-6 translate-x-0.5" />
              )}
            </span>
          </button>

          {/* Prev / next arrows — reveal on hover or keyboard focus */}
          <button
            type="button"
            onClick={() => go(current - 1)}
            aria-label="Previous clip"
            className="absolute left-3 top-1/2 z-20 flex size-9 -translate-y-1/2 items-center justify-center rounded-full bg-black/35 text-white opacity-0 ring-1 ring-white/20 backdrop-blur-sm transition-all duration-300 hover:bg-[var(--highlight)] hover:ring-[var(--highlight)] focus-visible:opacity-100 group-hover:opacity-100"
          >
            <ChevronLeft className="size-5" />
          </button>
          <button
            type="button"
            onClick={() => go(current + 1)}
            aria-label="Next clip"
            className="absolute right-3 top-1/2 z-20 flex size-9 -translate-y-1/2 items-center justify-center rounded-full bg-black/35 text-white opacity-0 ring-1 ring-white/20 backdrop-blur-sm transition-all duration-300 hover:bg-[var(--highlight)] hover:ring-[var(--highlight)] focus-visible:opacity-100 group-hover:opacity-100"
          >
            <ChevronRight className="size-5" />
          </button>

          {/* Clip label + dot navigation */}
          <div className="absolute inset-x-0 bottom-0 z-20 flex items-center justify-between gap-4 bg-gradient-to-t from-black/55 to-transparent px-4 pb-3.5 pt-10">
            <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-white/85">
              {heroClips[current].label}
            </span>
            <div className="flex items-center gap-2">
              {heroClips.map((clip, i) => (
                <button
                  key={clip.src}
                  type="button"
                  onClick={() => go(i)}
                  aria-label={`Show ${clip.label}`}
                  aria-current={i === current}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    i === current
                      ? 'w-6 bg-[var(--highlight)]'
                      : 'w-1.5 bg-white/45 hover:bg-white/70'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </Container>
  )
}

/* ─── Mobile app marquee — auto-scrolling phone screens ──────────────────── */
const mobileScreens = [
  { src: '/images/mobile_01.png', label: 'Onboarding' },
  { src: '/images/mobile_02.png', label: 'Know Your Leaders' },
  { src: '/images/mobile_03.png', label: 'Home Feed' },
  { src: '/images/mobile_04.png', label: 'Ward Selection' },
  { src: '/images/mobile_05.png', label: 'Officials Directory' },
  { src: '/images/mobile_06.png', label: 'Proposals & Voting' },
]

function MobileAppMarquee() {
  return (
    <div className="relative w-full overflow-hidden">
      {/* Track holds two identical sets; the keyframe slides it by exactly one set */}
      <div className="tarie-marquee-track flex w-max">
        {[false, true].map((isDuplicate) => (
          <div
            key={isDuplicate ? 'dup' : 'main'}
            aria-hidden={isDuplicate || undefined}
            className="flex gap-8 md:gap-12 pr-8 md:pr-12"
          >
            {mobileScreens.map((screen) => (
              <figure
                key={screen.src}
                className="flex flex-col items-center gap-4 w-[200px] md:w-[240px] flex-shrink-0"
              >
                <figcaption className="text-sm md:text-base font-semibold text-neutral-900 dark:text-white">
                  {screen.label}
                </figcaption>
                <div
                  className="relative w-full rounded-[16px] overflow-hidden bg-white dark:bg-zinc-900 shadow-xl border border-neutral-200/70 dark:border-zinc-800"
                  style={{ aspectRatio: '9 / 19.5' }}
                >
                  <Image
                    src={screen.src}
                    alt={isDuplicate ? '' : `Tarié citizen app — ${screen.label}`}
                    fill
                    className="object-cover object-top"
                    sizes="240px"
                  />
                </div>
              </figure>
            ))}
          </div>
        ))}
      </div>

      {/* Edge fades */}
      <div className="pointer-events-none absolute inset-y-0 left-0 w-16 md:w-32 bg-gradient-to-r from-background to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-16 md:w-32 bg-gradient-to-l from-background to-transparent" />
    </div>
  )
}

/* ─── My Role — compact bento grid: 2 + carousel/logo + 2 ────────────────── */
function WhatWasBuiltBento() {
  return (
    <div className="mt-8 grid gap-4 md:grid-cols-3 max-w-5xl">

      {/* Systems Design & Strategy */}
      <Fade>
        <div className="h-full rounded-3xl border border-[#E5E5E0] dark:border-zinc-800 bg-white dark:bg-zinc-900/50 p-5 shadow-sm flex flex-col">
          <div className="rounded-2xl overflow-hidden h-32 border border-[#E5E5E0]/60 dark:border-zinc-800/60
                          bg-gradient-to-br from-[#F4DACB]/80 via-[#FAEEE5] to-[#F7EFE6]/60
                          dark:from-[#B25533]/25 dark:via-zinc-900 dark:to-zinc-900">
            <SystemsMapIllustration />
          </div>
          <h3 className="mt-5 text-base font-bold text-[#1A1A1A] dark:text-white">
            Systems Design &amp; Strategy
          </h3>
          <p className="mt-2 text-sm leading-[1.65] text-[#555] dark:text-zinc-400">
            Breaking down a structural systems problem into an actionable product roadmap —
            identifying the key stakeholders, mapping the system&apos;s failure points, and
            defining how technology could intervene and for whom.
          </p>
        </div>
      </Fade>

      {/* Center — animated educational carousel + logo card (spans both rows) */}
      <Fade className="md:row-span-2">
        <div className="h-full flex flex-col gap-4">
          <div className="flex-1 rounded-3xl border border-[#E5E5E0] dark:border-zinc-800 shadow-sm overflow-hidden
                          bg-gradient-to-b from-[#F4DACB]/70 via-[#FBF1EA]/80 to-[#F7EFE6]/60
                          dark:from-[#B25533]/20 dark:via-zinc-900 dark:to-zinc-900
                          p-4 flex flex-col justify-center">
            <BriefCarousel />
          </div>
          <div className="rounded-3xl border border-neutral-200 bg-white shadow-sm px-6 py-4 flex items-center justify-center gap-3">
            <Image
              src="/images/tarie logo no bg.png"
              alt="Tarié logo"
              width={100}
              height={48}
              className="h-8 w-auto"
            />
            <span className="h-4 w-px bg-neutral-200" />
            <span className="font-mono text-xs text-neutral-500">tarie.org</span>
          </div>
        </div>
      </Fade>

      {/* Product Management */}
      <Fade>
        <div className="h-full rounded-3xl border border-[#E5E5E0] dark:border-zinc-800 bg-white dark:bg-zinc-900/50 p-5 shadow-sm flex flex-col">
          <RoadmapIllustration />
          <h3 className="mt-5 text-base font-bold text-[#1A1A1A] dark:text-white">
            Product Management
          </h3>
          <p className="mt-2 text-sm leading-[1.65] text-[#555] dark:text-zinc-400">
            Applied first-principles thinking and systems thinking to define the problem scope,
            prioritize the MVP, and sequence what gets built and why.
          </p>
        </div>
      </Fade>

      {/* Design Engineering */}
      <Fade>
        <div className="h-full rounded-3xl border border-[#E5E5E0] dark:border-zinc-800 bg-white dark:bg-zinc-900/50 p-5 shadow-sm flex flex-col">
          <ToolCloudIllustration />
          <h3 className="mt-5 text-base font-bold text-[#1A1A1A] dark:text-white">
            Design Engineering
          </h3>
          <p className="mt-2 text-sm leading-[1.65] text-[#555] dark:text-zinc-400">
            Built the prototype using AI-assisted design and development tools — translating
            governance logic into working product flows.
          </p>
        </div>
      </Fade>

      {/* Product Marketing & Systems Thinking */}
      <Fade>
        <div className="h-full rounded-3xl border border-[#E5E5E0] dark:border-zinc-800 bg-white dark:bg-zinc-900/50 p-5 shadow-sm flex flex-col">
          <div className="rounded-2xl overflow-hidden h-32 border border-[#E5E5E0]/60 dark:border-zinc-800/60
                          bg-gradient-to-br from-[#F4DACB]/80 via-[#FAEEE5] to-[#F7EFE6]/60
                          dark:from-[#B25533]/25 dark:via-zinc-900 dark:to-zinc-900">
            <SignalIllustration />
          </div>
          <h3 className="mt-5 text-base font-bold text-[#1A1A1A] dark:text-white">
            Product Marketing &amp; Systems Thinking
          </h3>
          <p className="mt-2 text-sm leading-[1.65] text-[#555] dark:text-zinc-400">
            Developed the positioning and communication strategy grounded in governance
            education — because ignorance of how the system truly works has historically
            benefited those in power.
          </p>
        </div>
      </Fade>

    </div>
  )
}

/* ─── Educational social-media carousel (center bento card) ──────────────── */
// To add a slide, drop the export in public/images and append a line here.
const briefSlides = [
  { src: '/images/tarie carousel 01.png', alt: 'Tarié systems brief — Nigeria’s governance infrastructure wasn’t designed for Nigerians' },
  { src: '/images/tarie carousel 02.png', alt: 'Tarié systems brief — slide 2' },
  { src: '/images/tarie carousel 03.png', alt: 'Tarié systems brief — slide 3' },
  { src: '/images/tarie carousel 04.png', alt: 'Tarié systems brief — slide 4' },
  { src: '/images/tarie carousel 05.png', alt: 'Tarié systems brief — slide 5' },
]

function BriefCarousel() {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const [failed, setFailed] = useState<Record<number, boolean>>({})

  useEffect(() => {
    if (paused) return
    const id = setInterval(() => setIndex((i) => (i + 1) % briefSlides.length), 4000)
    return () => clearInterval(id)
  }, [paused])

  return (
    <div
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="relative w-full aspect-square rounded-2xl overflow-hidden shadow-md bg-[#F4EAD7]">
        {briefSlides.map((slide, i) => (
          <div
            key={slide.src}
            className="absolute inset-0 transition-opacity duration-700"
            style={{ opacity: i === index ? 1 : 0 }}
            aria-hidden={i !== index}
          >
            {failed[i] ? (
              /* Branded stand-in until the slide export is added */
              <div className="w-full h-full flex flex-col items-center justify-center gap-3 px-8 text-center bg-[#F4EAD7]">
                <span className="font-serif text-3xl font-bold text-[#B25533] lowercase">tarié</span>
                <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-[#A4543F]">
                  Systems brief · {String(i + 1).padStart(2, '0')}
                </span>
                <span className="font-mono text-[10px] text-[#8a7f6d]">
                  add {slide.src.replace('/images/', '')} to public/images
                </span>
              </div>
            ) : (
              <Image
                src={slide.src}
                alt={slide.alt}
                fill
                className="object-cover"
                sizes="420px"
                onError={() => setFailed((f) => ({ ...f, [i]: true }))}
              />
            )}
          </div>
        ))}
      </div>

      {/* Dots */}
      <div className="flex justify-center gap-1.5 mt-5">
        {briefSlides.map((_, i) => (
          <button
            key={i}
            type="button"
            aria-label={`Go to slide ${i + 1}`}
            onClick={() => setIndex(i)}
            className={`h-1.5 rounded-full transition-all duration-300 ${
              i === index
                ? 'w-5 bg-[var(--highlight)]'
                : 'w-1.5 bg-neutral-400/50 dark:bg-zinc-600 hover:bg-neutral-500/70'
            }`}
          />
        ))}
      </div>
    </div>
  )
}

/* Hub-and-spoke systems map — every actor connected through one core */
function SystemsMapIllustration() {
  const nodes = [
    [270, 120], [243.6, 183.6], [180, 210], [116.4, 183.6],
    [90, 120], [116.4, 56.4], [180, 30], [243.6, 56.4],
  ] as const
  return (
    <svg viewBox="0 0 360 240" className="w-full h-full" role="img"
         aria-label="Systems map: citizens, officials, and agencies connected through one governance core">
      {/* Faint orbit rings */}
      <circle cx="180" cy="120" r="56" fill="none" className="stroke-[var(--highlight)]/10" strokeWidth="1" />
      <circle cx="180" cy="120" r="92" fill="none" className="stroke-[var(--highlight)]/10" strokeWidth="1" />

      {/* Spokes */}
      {nodes.map(([x, y], i) => (
        <line key={i} x1="180" y1="120" x2={x} y2={y}
              className="stroke-[var(--highlight)]/25" strokeWidth="1.25" />
      ))}

      {/* Outer nodes */}
      {nodes.map(([x, y], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r="12"
                  className="fill-white dark:fill-zinc-800 stroke-[var(--highlight)]/40"
                  strokeWidth="1.25" />
          <circle cx={x} cy={y} r="3.5" className="fill-[var(--highlight)]/60" />
        </g>
      ))}

      {/* Stray signal dots */}
      <circle cx="142" cy="84" r="3" className="fill-[var(--highlight)]/30" />
      <circle cx="226" cy="160" r="3" className="fill-[var(--highlight)]/30" />
      <circle cx="206" cy="74" r="2.5" className="fill-[var(--highlight)]/20" />

      {/* Core */}
      <circle cx="180" cy="120" r="24" className="fill-[var(--highlight)]" />
      <text x="180" y="120" dy="5" textAnchor="middle"
            className="fill-white font-bold" style={{ fontSize: 14 }}>
        T
      </text>
    </svg>
  )
}

/* Priority bars — scope, prioritize, sequence */
function RoadmapIllustration() {
  const rows = [
    { tag: 'P0', width: '85%', fill: 'bg-[var(--highlight)]' },
    { tag: 'P1', width: '62%', fill: 'bg-[var(--highlight)]/70' },
    { tag: 'P2', width: '42%', fill: 'bg-[var(--highlight)]/40' },
    { tag: 'P3', width: '26%', fill: 'bg-neutral-300 dark:bg-zinc-700' },
  ]
  return (
    <div className="rounded-2xl border border-[#E5E5E0]/60 dark:border-zinc-800/60 p-4 h-32 flex flex-col justify-center gap-2.5
                    bg-gradient-to-br from-[#F4DACB]/80 via-[#FAEEE5] to-[#F7EFE6]/60
                    dark:from-[#B25533]/25 dark:via-zinc-900 dark:to-zinc-900">
      {rows.map((row) => (
        <div key={row.tag} className="flex items-center gap-3">
          <span className="font-mono text-[9px] text-neutral-400 dark:text-zinc-500 w-5 flex-shrink-0">
            {row.tag}
          </span>
          <div className="h-2 rounded-full bg-neutral-200/80 dark:bg-zinc-800 flex-1 relative overflow-hidden">
            <div className={`absolute inset-y-0 left-0 rounded-full ${row.fill}`} style={{ width: row.width }} />
          </div>
        </div>
      ))}
      <p className="mt-1 font-mono text-[9px] tracking-[0.18em] uppercase text-neutral-400 dark:text-zinc-500 text-center">
        Scope → Prioritize → Sequence
      </p>
    </div>
  )
}

/* Floating tool cloud — the AI-assisted build stack */
function ToolCloudIllustration() {
  const chips = [
    { name: 'Figma', cls: 'w-12 h-12 text-[9px] left-[6%] top-[14%]', duration: '6s', delay: '0s' },
    { name: 'v0', cls: 'w-9 h-9 text-[9px] left-[42%] top-[8%]', duration: '7s', delay: '0.6s' },
    { name: 'Next.js', cls: 'w-14 h-14 text-[9px] right-[5%] top-[12%]', duration: '8s', delay: '0.2s' },
    { name: 'React', cls: 'w-10 h-10 text-[9px] left-[18%] bottom-[12%]', duration: '7.5s', delay: '1s' },
    { name: 'Tailwind', cls: 'w-12 h-12 text-[9px] left-[48%] bottom-[8%]', duration: '6.5s', delay: '0.4s' },
    { name: 'Cursor', cls: 'w-9 h-9 text-[9px] right-[12%] bottom-[20%]', duration: '7s', delay: '1.4s' },
  ]
  return (
    <div className="relative h-32 rounded-2xl overflow-hidden border border-[#E5E5E0]/70 dark:border-zinc-800/70
                    bg-gradient-to-b from-[#EFC9B4]/70 via-[#F6E2D4]/60 to-[#F7EFE6]/70
                    dark:from-[#B25533]/30 dark:via-zinc-900 dark:to-zinc-900">
      {chips.map((chip) => (
        <span
          key={chip.name}
          className={`tarie-float absolute rounded-full bg-white/85 dark:bg-zinc-800/85 backdrop-blur-sm shadow-sm
                      flex items-center justify-center font-semibold text-neutral-700 dark:text-zinc-200 ${chip.cls}`}
          style={{ animationDuration: chip.duration, animationDelay: chip.delay }}
        >
          {chip.name}
        </span>
      ))}
    </div>
  )
}

/* Broadcast arcs — civic signal reaching citizens */
function SignalIllustration() {
  return (
    <svg viewBox="0 0 360 240" className="w-full h-full" role="img"
         aria-label="Signal arcs radiating from a source toward scattered citizen dots">
      {/* Radiating arcs */}
      <path d="M 91.6 75 A 55 55 0 0 1 91.6 165" fill="none"
            className="stroke-[var(--highlight)]/45" strokeWidth="2" strokeLinecap="round" />
      <path d="M 117.4 38.1 A 100 100 0 0 1 117.4 201.9" fill="none"
            className="stroke-[var(--highlight)]/30" strokeWidth="2" strokeLinecap="round" />
      <path d="M 143.2 1.2 A 145 145 0 0 1 143.2 238.8" fill="none"
            className="stroke-[var(--highlight)]/15" strokeWidth="2" strokeLinecap="round" />

      {/* Citizen dots being reached */}
      <circle cx="205" cy="62" r="4" className="fill-[var(--highlight)]/50" />
      <circle cx="252" cy="112" r="5" className="fill-[var(--highlight)]/70" />
      <circle cx="218" cy="172" r="4" className="fill-[var(--highlight)]/50" />
      <circle cx="292" cy="74" r="3.5" className="fill-[var(--highlight)]/35" />
      <circle cx="304" cy="152" r="4.5" className="fill-[var(--highlight)]/45" />
      <circle cx="332" cy="114" r="3" className="fill-neutral-400/60 dark:fill-zinc-600" />
      <circle cx="262" cy="200" r="3" className="fill-neutral-400/60 dark:fill-zinc-600" />
      <circle cx="276" cy="36" r="3" className="fill-neutral-400/60 dark:fill-zinc-600" />

      {/* Source */}
      <circle cx="60" cy="120" r="18" className="fill-[var(--highlight)]" />
      <circle cx="60" cy="120" r="6" className="fill-white" />
    </svg>
  )
}
