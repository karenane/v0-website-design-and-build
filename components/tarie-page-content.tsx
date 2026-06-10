"use client"

import React, { useEffect, useRef } from "react"
import Link from "next/link"
import Image from "next/image"
import { DashboardStack } from "./dashboard-stack"

/* ─── Fade-in animation hook ─────────────────────────────────────────────── */
function useFadeIn() {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.style.opacity = "1"
          el.style.transform = "translateY(0)"
          observer.disconnect()
        }
      },
      { threshold: 0.12 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])
  return ref
}

/* ─── Counting stat hook ──────────────────────────────────────────────────── */
function useCountUp(target: number, duration = 1500) {
  const ref = useRef<HTMLSpanElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    let started = false
    const observer = new IntersectionObserver(([entry]) => {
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
    }, { threshold: 0.3 })
    observer.observe(el)
    return () => observer.disconnect()
  }, [target, duration])
  return ref
}

/* ─── Fade wrapper component ─────────────────────────────────────────────── */
function Fade({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const ref = useFadeIn()
  return (
    <div
      ref={ref}
      className={className}
      style={{ opacity: 0, transform: "translateY(24px)", transition: "opacity 0.7s ease, transform 0.7s ease" }}
    >
      {children}
    </div>
  )
}

/* ─── Animated stat ──────────────────────────────────────────────────────── */
function AnimatedStat({ value, suffix, label }: { value: number; suffix?: string; label: string }) {
  const numRef = useCountUp(value)
  return (
    <div>
      <p className="text-3xl md:text-4xl font-extrabold tracking-tight text-neutral-900 dark:text-white">
        <span ref={numRef}>0</span>{suffix}
      </p>
      <p className="mt-2 text-xs text-neutral-500 dark:text-zinc-400 font-medium">{label}</p>
    </div>
  )
}

/* ─── Main export ─────────────────────────────────────────────────────────── */
export function TariePageContent() {
  return (
    <>

      {/* ── SECTION 1: OVERVIEW ─────────────────────────────────────── */}
      <section id="overview" className="py-24 md:py-32">
        <Fade>
          <div className="mb-16 grid grid-cols-2 md:grid-cols-4 gap-6 bg-white dark:bg-zinc-900/50 border border-gray-200 dark:border-zinc-800/80 rounded-2xl p-8">
            <AnimatedStat value={240} suffix="M+" label="Nigeria's population" />
            <AnimatedStat value={774} label="Local Government Areas" />
            <AnimatedStat value={35} suffix="%" label="Population under 35" />
            <AnimatedStat value={8809} label="Wards across Nigeria" />
          </div>
        </Fade>
        <Fade className="mt-8">
          <p className="text-lg leading-[1.75] text-[#1A1A1A] dark:text-gray-100 max-w-3xl">
            Africa's first AI-powered governance intelligence infrastructure. AI isn't a feature — it's built into the system. Through modernizing governance infrastructure, over 200 million people can have direct, modernized channels to influence policies that affect their everyday lives — propose, track, and verify development projects for their communities, and communicate with their elected government officials through the Tarié Governance OS.
          </p>
        </Fade>
      </section>

      {/* ── SECTION 2: PROBLEM STATEMENT ────────────────────────────── */}
      <section id="problem" className="py-24 md:py-32 border-t border-[#E5E5E0] dark:border-zinc-800">
        <Fade>
          <p className="text-xs uppercase tracking-[0.15em] text-neutral-500 dark:text-zinc-400">
            The Problem
          </p>
        </Fade>
        <Fade className="mt-8">
          <blockquote className="border-l-4 border-purple-600 dark:border-purple-400 pl-6 text-2xl italic text-neutral-900 dark:text-white md:text-3xl leading-snug">
            "How can Africans move past the aftermath of colonialism and design governance systems that work for everyone inside them?"
          </blockquote>
        </Fade>
        <Fade className="mt-12">
          <div className="space-y-6 text-lg leading-[1.75] text-[#1A1A1A] dark:text-gray-100 max-w-3xl">
            <p>
              Nigeria's democratic institutions are failing — not because of bad leaders alone, but because the infrastructure connecting citizens to governance was never built. Inherited from a colonial era designed for extraction, not participation, this gap has persisted across administrations, parties, and decades. The problem is structural and systemic. So is our solution.
            </p>
            <p>
              Growing up in Niger Delta — the oil capital of Nigeria, yet one of its most underdeveloped regions — I saw firsthand how the distance between a local community's needs and a federal policy office isn't just miles. It's a complete absence of functional infrastructure.
            </p>
          </div>
        </Fade>
      </section>

      {/* ── SECTION 3: THE SYSTEMS PROBLEM ──────────────────────────── */}
      <section id="systems-problem" className="py-24 md:py-32 border-t border-[#E5E5E0] dark:border-zinc-800">
        <Fade>
          <p className="text-xs uppercase tracking-[0.15em] text-neutral-500 dark:text-zinc-400">
            The Systems Problem
          </p>
          <h2 className="mt-4 text-3xl font-bold leading-[1.2] text-[#1A1A1A] dark:text-white md:text-4xl max-w-3xl">
            A democracy that functions at the top — and is inaudible at the bottom.
          </h2>
        </Fade>

        <Fade className="mt-12">
          <div className="space-y-6 text-lg leading-[1.75] text-[#1A1A1A] dark:text-gray-100 max-w-3xl">
            <p>
              All founding principles of democracy share the same belief: that it requires a system guaranteeing the people the right to freely determine their own destiny. In Nigeria — Africa's largest democracy with over 240 million people — this promise has not been translated into infrastructure that bridges citizens and their government at any meaningful scale.
            </p>
            <p>
              Nigeria's governance framework was inherited from a colonial administration and remains fundamentally unchanged from colonial-era systems established over 80 years ago — a system deliberately designed to control populations and extract resources, not to serve them or hear them.
            </p>
            <p>
              In the decades since independence, political systems have changed hands repeatedly, but the underlying architecture has remained largely unchanged. There is still no standardized, accessible channel through which citizens can report failures, propose solutions, or hold institutions accountable across geographic and administrative boundaries.
            </p>
            <p>
              This structural silence has consequences. With a population exceeding 240 million — the majority of whom are under 35, digitally connected, and increasingly politically aware — the absence of functional participation infrastructure has become a profound source of civic disengagement and institutional illegitimacy.
            </p>
          </div>
        </Fade>

        <div className="mt-16 grid gap-12 md:grid-cols-2">
          <Fade>
            <div className="border-t border-[#E5E5E0] dark:border-zinc-800 pt-12">
              <p className="text-xs uppercase tracking-[0.1em] text-[#888] dark:text-zinc-400">
                The Citizen Problem
              </p>
              <div className="mt-6 space-y-4 text-lg leading-[1.75] text-[#1A1A1A] dark:text-gray-100">
                <p>
                  While technology has transformed how citizens communicate, work, and access services globally, the architecture linking citizens to their government persists largely untouched. Young Nigerians organize online, access information instantly, and report injustices on social media — yet none of these tools connect them to the institutions responsible for their communities' futures.
                </p>
                <p>
                  Young Nigerians organize online, protest on streets, and share evidence of governance failure across social media. But none of that energy feeds back into the institutions responsible for change. It evaporates. The frustration accumulates. The cycle repeats.
                </p>
              </div>
            </div>
          </Fade>
          <Fade>
            <div className="border-t border-[#E5E5E0] dark:border-zinc-800 pt-12">
              <p className="text-xs uppercase tracking-[0.1em] text-[#888] dark:text-zinc-400">
                The Officials Problem
              </p>
              <p className="mt-6 text-lg leading-[1.75] text-[#1A1A1A] dark:text-gray-100">
                Government officials operate within inherited frameworks they were born into — never trained to interrogate or improve them. This isn't an indictment of individuals. It's an indictment of systems we haven't invested in. Reimagining the system with the goal of building modern tools enables government officials to run operational services faster, efficiently, and meet modern expectations of what a proactive government looks like.
              </p>
            </div>
          </Fade>
        </div>

        <Fade className="mt-20">
          <div className="bg-neutral-950 dark:bg-zinc-900 rounded-2xl p-10 md:p-14">
            <p className="text-xs uppercase tracking-[0.15em] text-purple-400 mb-4">
              The Result and Current State of Governance in Africa
            </p>
            <div className="space-y-4 text-base md:text-lg leading-[1.75] text-neutral-200">
              <p>
                This structural misalignment ensures that even well-intentioned policies fail because the connective tissue between the state and its people is severed — doesn't exist.
              </p>
              <p>
                Nigeria's declining voter turnout, widespread civic disengagement among youth, and the persistence of corruption despite repeated anti-corruption campaigns all point to the same diagnosis: citizens have no reliable infrastructure for participation, and government has no reliable infrastructure for direct communications. Institutions that citizens cannot reach, cannot influence, and cannot hold accountable are institutions that lose trust — and eventually, legitimacy altogether.
              </p>
            </div>
          </div>
        </Fade>
      </section>

      {/* ── SECTION 4: THE INNOVATION ────────────────────────────────── */}
      <section id="innovation" className="py-24 md:py-32 border-t border-[#E5E5E0] dark:border-zinc-800">
        <Fade>
          <p className="text-xs uppercase tracking-[0.15em] text-neutral-500 dark:text-zinc-400">
            The Innovation
          </p>
          <h2 className="mt-4 text-3xl font-bold leading-[1.2] text-[#1A1A1A] dark:text-white md:text-4xl max-w-3xl">
            Fixing the root cause by building the layer that was never built.
          </h2>
        </Fade>
        <Fade className="mt-12">
          <p className="text-lg leading-[1.75] text-[#1A1A1A] dark:text-gray-100 max-w-3xl">
            Tarié Governance OS is building the first locally-designed unified governance operating system — a Governance Intelligence layer for government agencies and officials, and a Governance Participation layer for citizens. Our Citizen Engagement Platform gives every Nigerian — regardless of literacy level, geography, or income — a direct, structured channel to report issues, propose development projects, track government accountability, and contribute their voices to the decisions that shape their lives.
          </p>
        </Fade>

        {/* Two-column diagram */}
        <Fade className="mt-16">
          <div className="grid md:grid-cols-[1fr_auto_1fr] gap-0 items-stretch rounded-2xl overflow-hidden border border-[#E5E5E0] dark:border-zinc-800">
            {/* Citizen Layer */}
            <div className="bg-white dark:bg-zinc-900/50 p-8 md:p-10">
              <h3 className="text-sm font-bold uppercase tracking-[0.15em] text-neutral-900 dark:text-white mb-6">
                Citizen Layer
              </h3>
              <ul className="space-y-3">
                {[
                  "Report public service failures",
                  "Propose community development projects",
                  "Track government accountability",
                  "Communicate with elected officials"
                ].map((f) => (
                  <li key={f} className="flex gap-3 text-[#1A1A1A] dark:text-gray-100">
                    <span className="text-purple-600 dark:text-purple-400 mt-0.5">→</span>
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Bridge */}
            <div className="flex items-center justify-center bg-purple-600 px-6 py-8 md:py-0">
              <div className="flex flex-col items-center gap-2 text-white">
                <span className="text-2xl">⇌</span>
                <span className="text-[10px] uppercase tracking-widest font-bold writing-mode-vertical text-center leading-tight" style={{ writingMode: "vertical-rl" }}>
                  Tarié OS
                </span>
              </div>
            </div>

            {/* Government Layer */}
            <div className="bg-neutral-950 p-8 md:p-10">
              <h3 className="text-sm font-bold uppercase tracking-[0.15em] text-white mb-6">
                Government Intelligence Layer
              </h3>
              <ul className="space-y-3">
                {[
                  "Real-time civic signal synthesis",
                  "AI-prioritised issue escalation",
                  "LGA zone health mapping",
                  "Role-specific intelligence feeds"
                ].map((f) => (
                  <li key={f} className="flex gap-3 text-neutral-300">
                    <span className="text-purple-400 mt-0.5">→</span>
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Fade>
      </section>

      {/* ── SECTION 5: THE BET ───────────────────────────────────────── */}
      <section id="the-bet" className="py-24 md:py-32 border-t border-[#E5E5E0] dark:border-zinc-800">
        <Fade>
          <div className="bg-purple-600 dark:bg-purple-700 rounded-2xl p-10 md:p-16">
            <p className="text-xs uppercase tracking-[0.15em] text-purple-200 mb-4">
              The Bet
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-white leading-[1.2] max-w-2xl">
              Governance is infrastructure. And infrastructure can be rebuilt.
            </h2>
            <div className="mt-8 space-y-4 text-base md:text-lg text-purple-100 leading-[1.75] max-w-3xl">
              <p>
                In 5–10 years, the data Tarié generates compounds into something unprecedented: an empirical foundation for reimagining governance — designed by Africans, for Africans, backed by evidence rather than ideology.
              </p>
              <p>
                Our impact will be measured not just in downloads or active users, but in the quality of civic signal generated: how many citizens are reporting, what categories of public failures are most prevalent, how quickly government agencies respond, and how citizen trust shifts over time.
              </p>
            </div>
          </div>
        </Fade>
      </section>

      {/* ── SECTION 6: THE PRODUCT (Dashboard Stack) ─────────────────── */}
      <section id="the-product" className="border-t border-[#E5E5E0] dark:border-zinc-800">
        <DashboardStack />
      </section>

      {/* ── SECTION 7: MOBILE APP ────────────────────────────────────── */}
      <section id="mobile-app" className="py-24 md:py-32 border-t border-[#E5E5E0] dark:border-zinc-800">
        <Fade>
          <p className="text-xs uppercase tracking-[0.15em] text-neutral-500 dark:text-zinc-400">
            The Citizen App
          </p>
          <h2 className="mt-4 text-3xl font-bold leading-[1.2] text-[#1A1A1A] dark:text-white md:text-4xl">
            Governance in your pocket.
          </h2>
          <p className="mt-4 text-lg text-neutral-600 dark:text-zinc-400 max-w-2xl leading-relaxed">
            A consumer-grade civic app built for every Nigerian — regardless of literacy level, geography, or income. Report. Track. Engage.
          </p>
        </Fade>

        {/*
          MOBILE SCREENS DISPLAY
          ──────────────────────
          Layout: 2 rows × 3 columns on desktop (generous side whitespace).
          Each screen shown at natural phone proportions (9:19.5 aspect ratio).
          Subtle drop shadow, white background, no text overlay.
          Horizontal scroll on mobile.
        */}
        <Fade className="mt-16">
          <div className="px-4 md:px-16 lg:px-24">
            {/* Desktop: 2 rows of 3 */}
            <div className="hidden md:grid grid-cols-3 gap-8 lg:gap-12">
              {["mobile_01.png","mobile_02.png","mobile_03.png","mobile_04.png","mobile_05.png","mobile_06.png"].map((file, i) => (
                <div
                  key={i}
                  className="relative w-full rounded-[2rem] overflow-hidden bg-white shadow-xl border border-neutral-100 dark:border-zinc-800"
                  style={{ aspectRatio: "9/19.5" }}
                >
                  <Image
                    src={`/images/${file}`}
                    alt={`Tarié citizen app screen ${i + 1}`}
                    fill
                    className="object-cover object-top"
                  />
                </div>
              ))}
            </div>

            {/* Mobile: horizontal scroll row */}
            <div className="flex md:hidden gap-5 overflow-x-auto pb-4" style={{ scrollbarWidth: "none" }}>
              {["mobile_01.png","mobile_02.png","mobile_03.png","mobile_04.png","mobile_05.png","mobile_06.png"].map((file, i) => (
                <div
                  key={i}
                  className="relative flex-shrink-0 w-52 rounded-[2rem] overflow-hidden bg-white shadow-xl border border-neutral-100 dark:border-zinc-800"
                  style={{ aspectRatio: "9/19.5" }}
                >
                  <Image
                    src={`/images/${file}`}
                    alt={`Tarié citizen app screen ${i + 1}`}
                    fill
                    className="object-cover object-top"
                  />
                </div>
              ))}
            </div>
          </div>
        </Fade>
      </section>

      {/* ── SECTION 8: WHAT WAS BUILT ────────────────────────────────── */}
      <section id="what-was-built" className="py-24 md:py-32 border-t border-[#E5E5E0] dark:border-zinc-800">
        <Fade>
          <p className="text-xs uppercase tracking-[0.15em] text-neutral-500 dark:text-zinc-400">
            What Was Built
          </p>
          <h2 className="mt-4 text-3xl font-bold leading-[1.2] text-[#1A1A1A] dark:text-white md:text-4xl">
            End-to-end, from systems thinking to shipped prototype.
          </h2>
        </Fade>

        {/* Tab layout */}
        <WhatWasBuiltTabs />
      </section>

      {/* ── SECTION 9: ONGOING LEARNING ──────────────────────────────── */}
      <section id="ongoing-learning" className="py-24 md:py-32 border-t border-[#E5E5E0] dark:border-zinc-800">
        <Fade>
          <p className="text-xs uppercase tracking-[0.15em] text-neutral-500 dark:text-zinc-400">
            Ongoing Learning
          </p>
          <h2 className="mt-4 text-3xl font-bold leading-[1.2] text-[#1A1A1A] dark:text-white md:text-4xl">
            We're building in new territory.
          </h2>
        </Fade>
        <Fade className="mt-8">
          <p className="text-lg leading-[1.75] text-[#1A1A1A] dark:text-gray-100 max-w-3xl">
            Tarié operates in an entirely new terrain. Market positioning continues to evolve — acquisition will involve local channels: radio stations, billboards, social media influencers, and community leaders. Communication, growth, and retention strategy will be determined as real users engage with the product. What we know is the problem. The market will teach us the rest.
          </p>
        </Fade>

        <Fade className="mt-12">
          <div className="grid gap-6 sm:grid-cols-3">
            {[
              { title: "Proposed Pilot Region", sub: "Delta State, 25 LGAs", status: "Active conversations", color: "bg-green-500" },
              { title: "Fundraising", sub: "Applying to accelerators & incubators", status: "In progress", color: "bg-yellow-500" },
              { title: "Elections", sub: "Nigeria General Elections Jan/Feb 2027", status: "Strategic window", color: "bg-blue-500" },
            ].map((card) => (
              <div key={card.title} className="rounded-xl border border-[#E5E5E0] dark:border-zinc-800 bg-white dark:bg-zinc-900/50 p-6">
                <div className="flex items-center gap-2 mb-3">
                  <span className={`inline-block size-2 rounded-full ${card.color}`} />
                  <p className="text-xs uppercase tracking-[0.1em] text-[#888] dark:text-zinc-400">
                    {card.status}
                  </p>
                </div>
                <h3 className="text-xl font-bold text-[#1A1A1A] dark:text-white">{card.title}</h3>
                <p className="mt-2 text-sm text-[#666] dark:text-zinc-400">{card.sub}</p>
              </div>
            ))}
          </div>
        </Fade>
      </section>

      {/* ── FOOTER NAVIGATION ────────────────────────────────────────── */}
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
          <span className="text-2xl font-bold text-neutral-950 dark:text-white group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors">
            Comms Platform →
          </span>
        </Link>
      </div>

    </>
  )
}

/* ─── What Was Built Tabs ─────────────────────────────────────────────────── */
function WhatWasBuiltTabs() {
  const [active, setActive] = React.useState(0)
  const tabs = [
    {
      label: "Systems Design & Strategy",
      body: "Breaking down a structural systems problem into an actionable product roadmap — identifying the key stakeholders, mapping the system's failure points, and defining how technology could intervene and for whom."
    },
    {
      label: "Product Management",
      body: "Applied first-principles thinking and systems thinking to define the problem scope, prioritize the MVP, and sequence what gets built and why."
    },
    {
      label: "Design Engineering",
      body: "Built the prototype using AI-assisted design and development tools — translating governance logic into working product flows."
    },
    {
      label: "Product Marketing & Systems Thinking",
      body: "Developed the positioning and communication strategy grounded in governance education — because ignorance of how the system truly works has historically benefited those in power."
    }
  ]

  return (
    <div className="mt-12">
      {/* Tab buttons */}
      <div className="flex flex-wrap gap-2 border-b border-[#E5E5E0] dark:border-zinc-800 pb-4">
        {tabs.map((tab, i) => (
          <button
            key={i}
            onClick={() => setActive(i)}
            className={`px-4 py-2 text-sm font-semibold rounded-full transition-all duration-200
              ${active === i
                ? "bg-purple-600 text-white"
                : "text-neutral-600 dark:text-zinc-400 hover:text-neutral-950 dark:hover:text-white border border-neutral-200 dark:border-zinc-700"
              }`}
          >
            {tab.label}
          </button>
        ))}
      </div>
      {/* Tab content */}
      <div className="mt-8 max-w-3xl">
        <p className="text-lg leading-[1.75] text-[#1A1A1A] dark:text-gray-100">
          {tabs[active].body}
        </p>
      </div>
    </div>
  )
}