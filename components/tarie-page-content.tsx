'use client'

import React, { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Play, Pause, ChevronLeft, ChevronRight } from 'lucide-react'
import { TariePipelineFlow } from '@/components/tarie-pipeline'
import { DashboardStack } from '@/components/dashboard-stack'
import { Highlight } from '@/components/highlight'

/* --- Fade-in animation hook ------------------------------------------------------------ */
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

/* --- Counting stat hook --------------------------------------------------------------- */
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

/* --- Layout + animation wrappers ------------------------------------------------------ */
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

/* --- Editorial section label - magazine-style index + rule + eyebrow -------------- */
function SectionLabel({
  index,
  children,
  className = '',
}: {
  index: string
  children: React.ReactNode
  className?: string
}) {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <span className="font-mono text-xs font-bold text-[var(--highlight)]">BRIEF {index}</span>
      <span className="h-px w-6 bg-[var(--highlight)]/40" aria-hidden />
      <span className="text-xs font-bold uppercase tracking-[0.18em] text-neutral-500 dark:text-zinc-400">
        {children}
      </span>
    </div>
  )
}

/* --- Main export ---------------------------------------------------------------------- */
export function TariePageContent() {
  return (
    <>

      {/* -- SECTION 1: OVERVIEW ------------------------------------------------- */}
      <section id="overview">
        {/* Product demo leads the case study - multi-clip carousel in a desktop frame, within the page margin */}
        <HeroCarousel />

        {/* Centered statement - contained terracotta card, within the page margin */}
        <Container className="my-16 md:my-24">
          <Fade>
            <div className="rounded-2xl bg-[var(--highlight)] p-10 text-center dark:bg-[#b25533] md:p-16">
              <div className="mx-auto max-w-[620px]">
                <div className="mb-7 flex items-center justify-center gap-3">
                  <span className="font-mono text-xs font-bold text-white">BRIEF 01</span>
                  <span className="h-px w-6 bg-white/40" aria-hidden />
                  <span className="font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-white/85">
                    Overview
                  </span>
                </div>
                <h2 className="mb-8 text-[1.85rem] font-bold leading-[1.1] tracking-tight text-white md:text-4xl lg:text-[2.75rem]">
                  Africa&apos;s first AI-powered governance intelligence infrastructure.
                </h2>
                <p className="text-[15px] leading-[1.75] text-white/85 md:text-base">
                  AI isn&apos;t a feature. It&apos;s built into the system. Through modernizing governance
                  infrastructure, over 200 million people can have direct, modernized channels to
                  influence policies that affect their everyday lives: propose, track, and verify
                  development projects for their communities, and communicate with their elected
                  government officials through the Tarié Governance OS.
                </p>
              </div>
            </div>
          </Fade>
        </Container>
      </section>

      {/* -- SECTION 2: PROBLEM STATEMENT ------------------------------------------- */}
      <section id="problem" className="py-24 md:py-32">
        <Container>
          <Fade>
            <SectionLabel index="02">The Gap</SectionLabel>
          </Fade>
          <Fade className="mt-8">
            <blockquote className="border-l-4 border-[var(--highlight)] pl-6
                                   text-2xl italic text-neutral-900 dark:text-white md:text-3xl
                                   leading-snug max-w-3xl">
              &ldquo;What would governance infrastructure, civic tech and govtech, look like if it got
              the same effort, urgency, and capital that fintech got over the last decade?&rdquo;
            </blockquote>
          </Fade>

          {/* Nigeria scale stats - lives in the Problem section */}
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
              <p className="first-letter:float-left first-letter:mr-3 first-letter:mt-1.5 first-letter:font-heading first-letter:text-5xl first-letter:font-bold first-letter:leading-[0.72] first-letter:text-[var(--highlight)]">
                We complain about our governments every single day, yet the builders who reinvented
                how Africa moves money never turned that same energy toward the state itself. Over the
                last decade fintech got the talent, the urgency, and the capital. Governance got
                hashtags. The tools that would let citizens reach their government, and let officials
                actually serve, were never built. That gap, not bad leaders alone, is the problem
                Tarié exists to close.
              </p>
              <p>
                Growing up in Niger Delta, the oil capital of Nigeria, yet one of its most
                underdeveloped regions, I saw firsthand how the distance between a local
                community&apos;s needs and a federal policy office isn&apos;t just miles. It&apos;s a complete
                absence of functional infrastructure.
              </p>
            </div>
          </Fade>
        </Container>
      </section>

      {/* -- SECTION 3: THE SYSTEMS PROBLEM ----------------------------------------- */}
      <section id="systems-problem" className="py-24 md:py-32 border-t border-[#E5E5E0] dark:border-zinc-800">
        <Container>
          <Fade>
            <SectionLabel index="03">The Systems Problem</SectionLabel>
            <h2 className="mt-4 text-3xl font-bold leading-[1.2] text-[#1A1A1A] dark:text-white md:text-4xl max-w-3xl">
              A democracy that functions at the top and is inaudible at the bottom.
            </h2>
          </Fade>

          <Fade className="mt-12">
            <div className="space-y-6 text-lg leading-[1.75] text-[#1A1A1A] dark:text-gray-100 max-w-3xl">
              <p>
                All founding principles of democracy share the same belief: that it requires a
                system guaranteeing the people the right to freely determine their own destiny.
                In Nigeria, Africa&apos;s largest democracy with over 240 million people, this
                promise has not been translated into infrastructure that bridges citizens and
                their government at any meaningful scale.
              </p>
              <p>
                Nigeria&apos;s governance framework was inherited from a colonial administration and
                remains fundamentally unchanged from colonial-era systems established over 80
                years ago, a system deliberately designed to control populations and extract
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
                This structural silence has consequences. With a population exceeding 240 million,
                the majority of whom are under 35, digitally connected, and increasingly
                politically aware, the absence of functional participation infrastructure has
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
                    information instantly, and report injustices on social media, yet none of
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
                  Government officials operate within inherited frameworks they were born into,
                  never trained to interrogate or improve them. This isn&apos;t an indictment of
                  individuals.{' '}
                  <Highlight>It&apos;s an indictment of systems we haven&apos;t invested in</Highlight>.
                  Reimagining
                  the system with the goal of building modern tools enables government officials
                  to run operational services faster, efficiently, and meet modern expectations
                  of what a proactive government looks like.
                </p>
              </div>
            </Fade>
          </div>

        </Container>

        {/* Centered statement - same contained terracotta treatment as Overview */}
        <Container className="mt-20 md:mt-24">
          <Fade>
            <div className="rounded-2xl bg-[var(--highlight)] p-10 text-center dark:bg-[#b25533] md:p-16">
              <div className="mx-auto max-w-[620px]">
                <p className="mb-7 font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-white/70">
                  The Result and Current State of Governance in Africa
                </p>
                <h3 className="mb-8 text-[1.6rem] font-bold leading-[1.15] tracking-tight text-white md:text-3xl lg:text-[2.25rem]">
                  This structural misalignment ensures that even well-intentioned policies fail
                  because the connective tissue between the state and its people is severed and doesn&apos;t exist.
                </h3>
                <p className="text-[15px] leading-[1.75] text-white/85 md:text-base">
                  Nigeria&apos;s declining voter turnout, widespread civic disengagement among youth,
                  and the persistence of corruption despite repeated anti-corruption campaigns
                  all point to the same diagnosis: citizens have no reliable infrastructure for
                  participation, and government has no reliable infrastructure for direct
                  communications. Institutions that citizens cannot reach, cannot influence, and
                  cannot hold accountable are institutions that lose trust, and eventually,
                  legitimacy altogether.
                </p>
              </div>
            </div>
          </Fade>
        </Container>
      </section>

      {/* -- SECTION 4: THE INNOVATION ------------------------------------------------ */}
      <section id="innovation" className="py-24 md:py-32 border-t border-[#E5E5E0] dark:border-zinc-800">
        <Container>
          <Fade>
            <SectionLabel index="04">The Innovation</SectionLabel>
            <h2 className="mt-4 text-3xl font-bold leading-[1.2] text-[#1A1A1A] dark:text-white md:text-4xl max-w-3xl">
              Fixing the root cause by building the layer that was never built.
            </h2>
          </Fade>

          <Fade className="mt-10">
            <p className="max-w-3xl text-xl leading-[1.7] text-[#1A1A1A] dark:text-gray-100">
              Tarié Governance OS is building the first locally-designed unified governance
              operating system: a Governance Intelligence layer for government agencies and
              officials, and a Governance Participation layer for citizens. Our Citizen
              Engagement Platform gives every Nigerian, regardless of literacy level, geography,
              or income, a direct, structured channel to report issues, propose development
              projects, track government accountability, and contribute their voices to the
              decisions that shape their lives.
            </p>
          </Fade>

          {/* How It Works - horizontal pipeline, merged into this section */}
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

      {/* -- SECTION 5: THE BET ---------------------------------------------------- */}
      <section id="the-bet" className="py-24 md:py-32 border-t border-[#E5E5E0] dark:border-zinc-800">
        <Container>
          <Fade>
            <div className="bg-[var(--highlight)] dark:bg-[#b25533] rounded-2xl p-10 md:p-16">
              <div className="mb-4 flex items-center gap-3">
                <span className="font-mono text-xs font-bold text-white">BRIEF 05</span>
                <span className="h-px w-6 bg-white/40" aria-hidden />
                <span className="text-xs font-bold uppercase tracking-[0.18em] text-white/85">
                  The Bet
                </span>
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-white leading-[1.2] max-w-2xl">
                Governance is infrastructure. And infrastructure can be rebuilt.
              </h2>
              <div className="mt-8 space-y-4 text-base md:text-lg text-white/90 leading-[1.75] max-w-3xl">
                <p>
                  In 5-10 years, the data Tarié generates compounds into something unprecedented:
                  an empirical foundation for reimagining governance, designed by Africans, for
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

      {/* -- SECTION 6: THE PRODUCT (cascading dashboard stack) ------------------- */}
      <section id="the-product" className="border-t border-[#E5E5E0] dark:border-zinc-800">
        <DashboardStack />
      </section>

      {/* -- SECTION 7: THE MOBILE APP ------------------------------------------------ */}
      <section id="mobile-app" className="py-24 md:py-32 border-t border-[#E5E5E0] dark:border-zinc-800 overflow-hidden">
        <Container>
          <Fade>
            <SectionLabel index="07">The Citizen App</SectionLabel>
            <h2 className="mt-4 text-3xl font-bold leading-[1.2] text-[#1A1A1A] dark:text-white md:text-4xl">
              Governance in your pocket.
            </h2>
            <p className="mt-4 text-lg text-neutral-600 dark:text-zinc-400 max-w-2xl leading-relaxed">
              A consumer-grade civic app built for every Nigerian, regardless of literacy level,
              geography, or income. Report. Track. Engage.
            </p>
          </Fade>
        </Container>

        <Fade className="mt-16">
          <MobileAppMarquee />
        </Fade>
      </section>

      {/* -- SECTION 8: WHAT WAS BUILT ------------------------------------------------ */}
      <section id="what-was-built" className="py-24 md:py-32 border-t border-[#E5E5E0] dark:border-zinc-800">
        <Container>
          <Fade>
            <SectionLabel index="08">My Role</SectionLabel>
            <h2 className="mt-4 text-3xl font-bold leading-[1.2] text-[#1A1A1A] dark:text-white md:text-4xl max-w-3xl">
              End-to-end, from systems thinking to shipped prototype.
            </h2>
          </Fade>

          {/* Core competencies - moved here from the hero */}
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

      {/* -- SECTION 9: ONGOING LEARNING ---------------------------------------------- */}
      <section id="ongoing-learning" className="py-24 md:py-32 border-t border-[#E5E5E0] dark:border-zinc-800">
        <Container>
          <Fade>
            <SectionLabel index="09">Ongoing Learning</SectionLabel>
            <h2 className="mt-4 text-3xl font-bold leading-[1.2] text-[#1A1A1A] dark:text-white md:text-4xl">
              We&apos;re building in new territory.
            </h2>
          </Fade>
          <Fade className="mt-8">
            <div className="space-y-6 text-lg leading-[1.75] text-[#1A1A1A] dark:text-gray-100 max-w-3xl">
              <p>
                Learning from the market has been intriguing. My background in political science (B.Sc) focused on political economy, institutional theory, and comparative governance, plus the last 7 years building and scaling technology products across tech ecosystems as a user experience designer and researcher reaching over 15 million users, have equipped me with a unique foundational knowledge to navigate this intricate, multilayered problem space, before I had the practical experience of interacting with government agencies directly.
              </p>
              <p>
                8 months of full-time commitment to this work, including building, researching, and back-and-forth proposal submissions to various government agencies digitally and in person in Delta State, one of Nigeria's largest oil-producing regions, I've come to learn that the failure I keep encountering is not a lack of ideas on how the institutions should modernize. It's a plethora of other things that I've categorized into 2 groups:
              </p>
            </div>
          </Fade>

          {/* Market insights cards */}
          <Fade className="mt-12">
            <div className="space-y-6 max-w-3xl">
              {/* Card 1: Resistance to Software Adoption (neutral/muted) */}
              <article className="rounded-2xl border border-[#E5E5E0] bg-white dark:border-zinc-800 dark:bg-zinc-900/50 p-8 md:p-10">
                <h3 className="text-lg md:text-xl font-bold text-[#1A1A1A] dark:text-white mb-5">
                  Resistance to Software Adoption
                </h3>
                <div className="space-y-4 text-base leading-[1.75] text-[#555] dark:text-zinc-300">
                  <p>
                    Digital infrastructure could close the gap between citizens and the state - which is exactly why it gets treated as a threat by the administrators whose authority depends on that gap staying open. Outdated systems produce communication failures; those failures get labeled "underdevelopment"; the proposed fix is the one thing incumbents have the strongest incentive to resist. Not outright rejection--selective adoption, on terms that protect their position rather than close the gap.
                  </p>
                  <p>
                    In my interactions with Delta State so far, no agency has given me a clear yes or no. What I get instead, the moment I use words like "tech" or "information," is a redirect: officials point me to other departments they believe are already doing what I'm proposing. The state has multiple agencies scattered across ministries, each with a partial claim to this territory, and yet the information gap between citizens and government persists regardless. That contradiction, more agencies than the problem should require, and still no functioning bridge, is itself data. Delta State is one of 36, and I've focused here deliberately: a single deep engagement tells me more about how an institution actually behaves under pressure than a shallow pass across all 36 would.
                  </p>
                  <p>
                    Building Tarié, two interconnected products--a Governance Intelligence dashboard and a citizen reporting platform--designed for everyone in the system: citizens, government agencies, and their officials, is by definition changemaking. However, I've come to think the resistance to innovation itself, not the adoption of the technology, is the real research object.
                  </p>
                  <p>
                    The main bone of contention in my research so far, where the group opposes innovation not only for the fear of replacement and accountability to the people it claims to serve, is why these governance institutions persist in inefficient equilibria even when better alternatives are visible to everyone inside them.
                  </p>
                </div>
              </article>

              {/* Card 2: Decision Making Evaluation (accent-colored, larger) */}
              <article className="overflow-hidden rounded-2xl border border-foreground bg-foreground p-8 text-background lg:p-12 dark:border-[#b25533] dark:bg-[#b25533] dark:text-white">
                <h3 className="text-lg md:text-xl font-bold mb-5">
                  Decision Making Evaluation
                </h3>
                <div className="space-y-4 text-base leading-[1.75] text-background/80 dark:text-white">
                  <p>
                    I originally read the resistance to meaningful software adoption as a pathology to overcome through a method I called "gentle parenting into accepting innovation." I think differently now. In the age of AI, the more useful question is one of balance: some resistance to innovation is a system's last remaining defense of human judgment inside it. This matters especially for the group at the center of my research. Africans have lived through the invasive disruption of colonialism--a foreign system imposed on their way of life, their institutions, and their culture. Given that history, some incumbent self-protection against "innovation," however good it promises to be, is a reasonable response, not just an obstacle.
                  </p>
                  <p>
                    In the case of my current research group, governance institutions that have seen little to no innovation since the 1990s, the failure mode I want to study isn't "systems refuse to innovate." It's the harder question: to what extent should a governance system innovate? Where does the line sit between changes that restore meaningful human involvement in decision-making, and changes that simply hand that involvement to whichever actor--human or AI--is most efficient at capturing it?
                  </p>
                  <p>
                    The actual decision-makers are people above 50, men and women with little to no technical fluency, in a field where the technology itself is still young, however fast it's moving. In a group defined by outdated bureaucratic process and redundant chains of contact, my working estimate is that the likelihood of decision-makers actually using the software themselves is low, closer to 10% than 50%. They'll rely on subordinates to brief them on what's happening, which means the software largely misses the audience it was designed for. But then again--is it so bad to have younger, technologically fluent people pulled into governance rooms? Could they flag a report, a crisis, or a looming one, in the course of briefing the actual decision-makers, and have it land appropriately, in ways that moves government agencies from reacting to situations that intelligence could have pre-empted?
                  </p>
                  <p>
                    In Tarié's four-part blueprint, one column is Generational Transfer of Knowledge - bringing young people into the room and opening a channel for incumbent officials to work alongside them, so the young learn from the old and the old are, in turn, sharpened by the perspective of their time. As the person designing this model, I've tried to weigh it honestly rather than just advocate for it. Young staff being used as messengers without real influence, or officials treating the relationship as symbolic rather than substantive. Those are real risks. But on balance, I don't think it's a bad thing for young people to be using the tool. Still, part of me doesn't think that's sufficient on its own. Do the core decision-makers themselves need to become more technologically fluent--or does surrounding them with capable, connected people move us out of the inefficient equilibrium everyone inside the system can already see, without requiring the decision-makers to change at all? I don't have that answer yet. I'll find out as this goes further.
                  </p>
                  <p>
                    In the end, I've reached a point where I have to make a patriotic decision above personal gain: to deeply understand to what extent Nigeria's governance system should innovate, whose hands the tools belong in, and what problem Tarié actually needs to focus on within Governance Intelligence.
                  </p>
                </div>
              </article>
            </div>
          </Fade>
        </Container>
      </section>

      {/* -- FOOTER NAVIGATION ---------------------------------------------------- */}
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

/* --- Hero product demo - multi-clip carousel in a desktop browser frame ------ */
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

  /* Auto-advance while playing - paused state stops the cycle. */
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
        {/* Title bar - desktop window chrome */}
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

        {/* Video stage - stacked clips crossfade, controls overlay */}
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

          {/* Full-stage play/pause toggle - sits beneath the arrows & dots */}
          <button
            type="button"
            onClick={toggle}
            aria-label={playing ? 'Pause' : 'Play'}
            className="absolute inset-0 z-10 flex items-center justify-center"
          >
            <span className="flex size-14 items-center justify-center rounded-full bg-black/40 text-white ring-1 ring-white/30 backdrop-blur-sm transition-all duration-300 group-hover:scale-105">
              {playing ? (
                <Pause className="size-6" />
              ) : (
                <Play className="size-6 translate-x-0.5" />
              )}
            </span>
          </button>

          {/* Prev / next arrows - reveal on hover or keyboard focus */}
          <button
            type="button"
            onClick={() => go(current - 1)}
            aria-label="Previous clip"
            className="absolute left-3 top-1/2 z-20 flex size-9 -translate-y-1/2 items-center justify-center rounded-full bg-black/35 text-white opacity-0 ring-1 ring-white/20 backdrop-blur-sm transition-opacity group-hover:opacity-100"
          >
            <ChevronLeft className="size-5" />
          </button>
          <button
            type="button"
            onClick={() => go(current + 1)}
            aria-label="Next clip"
            className="absolute right-3 top-1/2 z-20 flex size-9 -translate-y-1/2 items-center justify-center rounded-full bg-black/35 text-white opacity-0 ring-1 ring-white/20 backdrop-blur-sm transition-opacity group-hover:opacity-100"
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

/* --- Mobile app marquee - auto-scrolling phone screens ----------------------- */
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
                    alt={isDuplicate ? '' : `Tarié citizen app - ${screen.label}`}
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

/* --- My Role - compact bento grid: 2 + carousel + 2 --------------------------- */
function WhatWasBuiltBento() {
  return (
    <div className="mt-8 grid max-w-5xl gap-4 md:grid-cols-3">

      {/* Systems Design & Strategy */}
      <BentoCard title="Systems Design & Strategy" illustration={<SystemsMapIllustration />}>
        Breaking down a structural systems problem into an actionable product roadmap:
        identifying the key stakeholders, mapping the system&apos;s failure points, and
        defining how technology could intervene and for whom.
      </BentoCard>

      {/* Center - social carousel filling the whole card (spans both rows) */}
      <Fade className="md:row-span-2">
        <div className="flex h-full flex-col overflow-hidden rounded-3xl border border-[#E5E5E0] bg-white shadow-sm dark:border-zinc-800 dark:bg-zinc-900/50">
          <BriefCarousel />
        </div>
      </Fade>

      {/* Product Management */}
      <BentoCard title="Product Management" illustration={<RoadmapIllustration />}>
        Applied first-principles thinking and systems thinking to define the problem scope,
        prioritize the MVP, and sequence what gets built and why.
      </BentoCard>

      {/* Design Engineering - floating build-stack icons */}
      <BentoCard title="Design Engineering" illustration={<DesignEngineeringIcons />}>
        Built the prototype using AI-assisted design and development tools, translating
        governance logic into working product flows.
      </BentoCard>

      {/* Product Marketing & Systems Thinking - text only */}
      <Fade>
        <div className="flex h-full flex-col justify-center overflow-hidden rounded-3xl border border-[#E5E5E0] bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900/50">
          <h3 className="text-base font-bold text-[#1A1A1A] dark:text-white">
            Product Marketing &amp; Systems Thinking
          </h3>
          <p className="mt-2 text-sm leading-[1.65] text-[#555] dark:text-zinc-400">
            Developed the positioning and communication strategy grounded in governance
            education, because ignorance of how the system truly works has historically
            benefited those in power.
          </p>
        </div>
      </Fade>

    </div>
  )
}

/* Shared bento card - full-bleed illustration band edge-to-edge, text below. */
function BentoCard({
  title,
  illustration,
  children,
}: {
  title: string
  illustration: React.ReactNode
  children: React.ReactNode
}) {
  return (
    <Fade>
      <div className="flex h-full flex-col overflow-hidden rounded-3xl border border-[#E5E5E0] bg-white shadow-sm dark:border-zinc-800 dark:bg-zinc-900/50">
        <div className="h-32 w-full">{illustration}</div>
        <div className="flex flex-1 flex-col p-5">
          <h3 className="text-base font-bold text-[#1A1A1A] dark:text-white">{title}</h3>
          <p className="mt-2 text-sm leading-[1.65] text-[#555] dark:text-zinc-400">{children}</p>
        </div>
      </div>
    </Fade>
  )
}

/* --- Educational social carousel (center bento card) -------------------------- */
// Portrait (9:16) slides fill the tall center card. To swap, drop new exports
// in public/images and update the paths here.
const briefSlides = [
  { src: '/images/tarie-carousel-tall-1.jpg', alt: 'Tarié social brief - Nigeria has had 8 presidents since independence; the system hasn\'t changed once' },
  { src: '/images/tarie-carousel-tall-2.jpg', alt: 'Tarié social brief - the problem isn\'t just the people in power, it\'s the architecture they inherited' },
  { src: '/images/tarie-carousel-tall-3.jpg', alt: 'Tarié social brief - slide 3' },
  { src: '/images/tarie-carousel-tall-4.jpg', alt: 'Tarié social brief - we\'re building the missing layer, launching 2026' },
]

function BriefCarousel() {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (paused) return
    const id = setInterval(() => setIndex((i) => (i + 1) % briefSlides.length), 4500)
    return () => clearInterval(id)
  }, [paused])

  return (
    <div
      className="relative h-full w-full min-h-[440px]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {briefSlides.map((slide, i) => (
        <div
          key={slide.src}
          className="absolute inset-0 transition-opacity duration-700"
          style={{ opacity: i === index ? 1 : 0 }}
          aria-hidden={i !== index}
        >
          <Image
            src={slide.src}
            alt={slide.alt}
            fill
            className="object-cover object-top"
            sizes="380px"
          />
        </div>
      ))}

      {/* Dot navigation - pill keeps dots legible over any slide colour */}
      <div className="absolute inset-x-0 bottom-3 flex justify-center">
        <div className="flex items-center gap-1.5 rounded-full bg-black/30 px-2.5 py-1.5 backdrop-blur-sm">
          {briefSlides.map((_, i) => (
            <button
              key={i}
              type="button"
              aria-label={`Go to slide ${i + 1}`}
              onClick={() => setIndex(i)}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                i === index ? 'w-4 bg-white' : 'w-1.5 bg-white/50 hover:bg-white/80'
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  )
}

/* Hub-and-spoke systems map - every actor connected through one core */
function SystemsMapIllustration() {
  const nodes = [
    [270, 120], [243.6, 183.6], [180, 210], [116.4, 183.6],
    [90, 120], [116.4, 56.4], [180, 30], [243.6, 56.4],
  ] as const
  return (
    <div className="h-full w-full bg-gradient-to-br from-[#F4DACB]/80 via-[#FAEEE5] to-[#F7EFE6]/60 dark:from-[#B25533]/25 dark:via-zinc-900 dark:to-zinc-900">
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
    </div>
  )
}

/* Priority bars - scope, prioritize, sequence */
function RoadmapIllustration() {
  const rows = [
    { tag: 'P0', width: '85%', fill: 'bg-[var(--highlight)]' },
    { tag: 'P1', width: '62%', fill: 'bg-[var(--highlight)]/70' },
    { tag: 'P2', width: '42%', fill: 'bg-[var(--highlight)]/40' },
    { tag: 'P3', width: '26%', fill: 'bg-neutral-300 dark:bg-zinc-700' },
  ]
  return (
    <div className="flex h-full flex-col justify-center gap-2.5 p-5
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
        Scope to Prioritize to Sequence
      </p>
    </div>
  )
}

/* --- Design Engineering - floating brand-icon tiles (the build stack) --------- */
function ClaudeGlyph() {
  // Anthropic-style coral sunburst
  const rays = Array.from({ length: 8 }, (_, i) => {
    const a = (Math.PI / 4) * i
    const cx = 12
    const cy = 12
    const r1 = 3.4
    const r2 = 9
    return (
      <line
        key={i}
        x1={cx + Math.cos(a) * r1}
        y1={cy + Math.sin(a) * r1}
        x2={cx + Math.cos(a) * r2}
        y2={cy + Math.sin(a) * r2}
      />
    )
  })
  return (
    <svg viewBox="0 0 24 24" className="size-5" aria-hidden="true">
      <g stroke="#D97757" strokeWidth="2" strokeLinecap="round">
        {rays}
      </g>
    </svg>
  )
}

function VercelGlyph() {
  return (
    <svg viewBox="0 0 24 24" className="size-4" aria-hidden="true">
      <path d="M12 4 L21 20 L3 20 Z" className="fill-neutral-900 dark:fill-white" />
    </svg>
  )
}

function FigmaGlyph() {
  return (
    <svg viewBox="0 0 16 24" className="h-5 w-auto" aria-hidden="true">
      <circle cx="4" cy="4" r="4" fill="#F24E1E" />
      <circle cx="4" cy="12" r="4" fill="#A259FF" />
      <circle cx="4" cy="20" r="4" fill="#0ACF83" />
      <circle cx="12" cy="4" r="4" fill="#FF7262" />
      <circle cx="12" cy="12" r="4" fill="#1ABCFE" />
    </svg>
  )
}

function CursorGlyph() {
  return (
    <svg viewBox="0 0 24 24" className="size-4" aria-hidden="true">
      <path
        d="M12 3 L20 7.5 V16.5 L12 21 L4 16.5 V7.5 Z"
        className="fill-none stroke-neutral-900 dark:stroke-white"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M12 12 V21 M4 7.5 L12 12 L20 7.5"
        className="fill-none stroke-neutral-900/50 dark:stroke-white/50"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function DesignEngineeringIcons() {
  const tiles = [
    { key: 'claude', glyph: <ClaudeGlyph />, cls: 'left-[6%] top-[16%] size-11', duration: '6s', delay: '0s' },
    {
      key: 'v0',
      glyph: <span className="font-heading text-sm font-extrabold text-neutral-900 dark:text-white">v0</span>,
      cls: 'left-[36%] top-[7%] size-10',
      duration: '7s',
      delay: '0.5s',
    },
    { key: 'vercel', glyph: <VercelGlyph />, cls: 'right-[7%] top-[14%] size-11', duration: '6.5s', delay: '0.2s' },
    { key: 'figma', glyph: <FigmaGlyph />, cls: 'left-[16%] bottom-[12%] size-10', duration: '7.5s', delay: '1s' },
    {
      key: 'notion',
      glyph: <span className="font-heading text-base font-extrabold text-neutral-900 dark:text-white">N</span>,
      cls: 'left-[46%] bottom-[8%] size-11',
      duration: '6.2s',
      delay: '0.7s',
    },
    { key: 'cursor', glyph: <CursorGlyph />, cls: 'right-[13%] bottom-[18%] size-10', duration: '7.2s', delay: '1.3s' },
  ]
  return (
    <div className="relative h-full w-full overflow-hidden bg-gradient-to-b from-[#EFC9B4]/70 via-[#F6E2D4]/60 to-[#F7EFE6]/70 dark:from-[#B25533]/30 dark:via-zinc-900 dark:to-zinc-900">
      {tiles.map((t) => (
        <span
          key={t.key}
          className={`tarie-float absolute flex items-center justify-center rounded-xl bg-white shadow-md ring-1 ring-black/5 dark:bg-zinc-800 dark:ring-white/10 ${t.cls}`}
          style={{ animationDuration: t.duration, animationDelay: t.delay }}
        >
          {t.glyph}
        </span>
      ))}
    </div>
  )
}
