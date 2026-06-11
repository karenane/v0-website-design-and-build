'use client'

import React from 'react'
import { TariePipelineFlow } from '@/components/tarie-pipeline'

// ─── Layout utilities ───────────────────────────────────────────────────────

// Constrains text content to a readable width with horizontal padding
function ProseSection({
  children,
  className = '',
}: {
  children: React.ReactNode
  className?: string
}) {
  return (
    <div className={`max-w-[720px] mx-auto px-6 md:px-8 ${className}`}>
      {children}
    </div>
  )
}

// Full-bleed: dashboard and product screenshots break out of prose width
function FullBleed({
  children,
  className = '',
}: {
  children: React.ReactNode
  className?: string
}) {
  return (
    <div className={`w-full overflow-hidden ${className}`}>
      {children}
    </div>
  )
}

// ─── Page content ────────────────────────────────────────────────────────────

export function TariePageContent() {
  return (
    <>
      {/* ─── Section 1: Overview — two-column header ─── */}
      <section id="overview" className="pt-16 pb-12">
        <ProseSection>
          <div className="border-t border-[#E5E3DF] pt-8 md:pt-10">
            <div className="flex flex-col md:grid md:grid-cols-[200px_1fr] gap-8 md:gap-14">

              {/* Left column — metadata */}
              <div className="flex flex-col gap-4 pt-1">
                <span className="font-mono text-[11px] tracking-[0.18em] text-[#7C3AED] uppercase">
                  01 / Ventures
                </span>
                <span className="text-sm text-[#888] font-normal">2023 – Present</span>
                <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full
                                 bg-emerald-50 border border-emerald-200
                                 text-emerald-700 text-xs font-medium w-fit">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 flex-shrink-0" />
                  Pilot Active — Delta State, Nigeria
                </span>
              </div>

              {/* Right column — title, roles, tags */}
              <div className="flex flex-col gap-7">
                <h1 className="text-[2.6rem] md:text-5xl lg:text-[3.4rem] font-bold
                               text-[#0A0A0A] leading-[1.06] tracking-tight">
                  Tarié — Modernizing Governance Systems for Africa
                </h1>
                <p className="text-[15px] text-[#888] font-normal leading-relaxed">
                  Founder · End-to-End Product Designer · Systems Thinker · Design Engineer
                </p>
                <div className="flex flex-col gap-3">
                  <span className="font-mono text-[10px] tracking-[0.2em] text-[#ABABAB] uppercase">
                    Core Competencies
                  </span>
                  <div className="flex flex-wrap gap-2">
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
                        className="px-3 py-1 rounded-full border border-[#7C3AED]/25
                                   text-[#7C3AED] text-xs font-medium bg-[#7C3AED]/[0.03]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

            </div>
          </div>
        </ProseSection>
      </section>

      {/* ─── Full-bleed: Governance Intelligence Dashboard (light mode) ─── */}
      {/* Hosted asset — swap to /images/tarie/... if a local copy is added to public/ */}
      <FullBleed className="my-10 md:my-14">
        <img
          src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Overview_Governance%20Intelligence-jNZ4BmlqLnKE68roCT9NQDyslblHLy.png"
          alt="Tarié Governance Intelligence Dashboard — Overview, light mode"
          className="w-full h-auto block"
        />
      </FullBleed>

      {/* ─── AI infrastructure statement — dark centered section ─── */}
      <section className="py-20 md:py-28 bg-[#17120E]">
        <div className="max-w-[620px] mx-auto px-6 md:px-8 text-center">
          <p className="text-[#7C3AED] font-mono text-[11px] tracking-[0.22em] uppercase mb-7">
            What We Built
          </p>
          <h2 className="text-[1.85rem] md:text-4xl lg:text-[2.75rem] font-bold
                         text-[#F5F0E8] leading-[1.1] tracking-tight mb-8">
            Africa&apos;s first AI-powered governance intelligence infrastructure.
          </h2>
          <p className="text-[15px] md:text-base text-[#9B9590] leading-[1.75]">
            AI isn&apos;t a feature — it&apos;s built into the system. Through modernizing governance
            infrastructure, over 200 million people can have direct, modernized channels to
            influence policies that affect their everyday lives — propose, track, and verify
            development projects for their communities, and communicate with their elected
            government officials through the Tarié Governance OS.
          </p>
        </div>
      </section>

      {/* ─── Section 2: Problem Statement ─── */}
      <section id="problem" className="py-24 md:py-32">
        <ProseSection>
          <p className="text-xs uppercase tracking-[0.15em] text-neutral-500 dark:text-zinc-400">
            The Problem
          </p>
          <blockquote className="mt-8 border-l-4 border-neutral-900 dark:border-white pl-6
                                  text-2xl italic text-neutral-900 dark:text-white md:text-3xl">
            How can Africans move past the aftermath of colonialism and design
            governance systems that work for everyone inside them?
          </blockquote>

          {/* Nigeria scale stats — placed after the colonial quote */}
          <div className="mt-10 mb-2">
            <div className="rounded-2xl border border-[#E8E5E0] bg-white px-6 py-7 md:px-8 md:py-8">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-4">
                {[
                  { value: '240M+', label: "Nigeria's population" },
                  { value: '774',   label: 'Local Government Areas' },
                  { value: '35%',   label: 'Population under 35' },
                  { value: '8,809', label: 'Wards across Nigeria' },
                ].map(({ value, label }) => (
                  <div key={value} className="flex flex-col gap-1">
                    <span className="text-2xl md:text-[1.75rem] font-bold text-[#0A0A0A] tracking-tight">
                      {value}
                    </span>
                    <span className="text-[13px] text-[#999] font-normal leading-snug">
                      {label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-12 space-y-6 text-lg leading-[1.75] text-[#1A1A1A] dark:text-gray-100">
            <p>
              Nigeria&apos;s democratic institutions are failing — not because of bad leaders alone,
              but because the infrastructure connecting citizens to governance was never built.
              Inherited from a colonial era designed for extraction, not participation, this gap
              has persisted across administrations, parties, and decades. The problem is structural
              and systemic. So is our solution.
            </p>
            <p>
              Growing up in Niger Delta — the oil capital of Nigeria, yet one of its most
              underdeveloped regions — I saw firsthand how the distance between a local
              community&apos;s needs and a federal policy office isn&apos;t just miles. It&apos;s a complete
              absence of functional infrastructure.
            </p>
          </div>
        </ProseSection>
      </section>

      {/* ─── Section 3: The Systems Problem ─── */}
      <section id="systems" className="py-24 md:py-32">
        <ProseSection>
          <p className="text-xs uppercase tracking-[0.15em] text-neutral-500 dark:text-zinc-400">
            The Systems Problem
          </p>
          <h2 className="mt-4 text-3xl font-bold leading-[1.2] text-[#1A1A1A] dark:text-white md:text-4xl">
            A democracy that functions at the top — and is inaudible at the bottom.
          </h2>
          <div className="mt-12">
            <p className="text-lg leading-[1.75] text-[#1A1A1A] dark:text-gray-100">
              All founding principle states that democracy requires a system that guarantees
              the people the right to freely determine their own destiny. In Nigeria—Africa&apos;s
              largest democracy with over 240 million people—this promise has not been translated
              into infrastructure that bridges citizens and their government at any meaningful scale.
            </p>
            <p className="mt-6 text-lg leading-[1.75] text-[#1A1A1A] dark:text-gray-100">
              Nigeria&apos;s governance framework was inherited from a colonial administration and
              remains fundamentally unchanged from colonial-era systems established over 80 years
              ago—a system deliberately designed to control populations and extract resources,
              not to serve them or hear them.
            </p>
          </div>

          <div className="mt-16 grid gap-12 md:grid-cols-2">
            <div className="border-t border-[#E5E5E0] dark:border-zinc-800 pt-12">
              <p className="text-xs uppercase tracking-[0.1em] text-[#888] dark:text-zinc-400">
                The Citizen Problem
              </p>
              <p className="mt-6 text-lg leading-[1.75] text-[#1A1A1A] dark:text-gray-100">
                While technology has transformed how citizens communicate, work, and access
                services globally, the architecture linking citizens to their government persists
                largely untouched. Young Nigerians organize online, access information instantly,
                and report injustices on social media—yet none of these tools connect them to the
                institutions responsible for their communities&apos; futures.
              </p>
            </div>
            <div className="border-t border-[#E5E5E0] dark:border-zinc-800 pt-12">
              <p className="text-xs uppercase tracking-[0.1em] text-[#888] dark:text-zinc-400">
                The Officials Problem
              </p>
              <p className="mt-6 text-lg leading-[1.75] text-[#1A1A1A] dark:text-gray-100">
                Government officials operate within inherited frameworks they were born into —
                not trained to interrogate or improve them. Redesigning this infrastructure
                allows individuals to run operational platforms that perform.
              </p>
            </div>
          </div>
        </ProseSection>
      </section>

      {/* ─── Section 4: The Innovation ─── */}
      <section id="innovation" className="py-24 md:py-32">
        <ProseSection>
          <p className="text-xs uppercase tracking-[0.15em] text-neutral-500 dark:text-zinc-400">
            The Innovation
          </p>
          <h2 className="mt-4 text-3xl font-bold leading-[1.2] text-[#1A1A1A] dark:text-white md:text-4xl">
            Fixing the root cause by building the layer that was never built.
          </h2>
          <div className="mt-12 space-y-6 text-lg leading-[1.75] text-[#1A1A1A] dark:text-gray-100">
            <p>
              Tarié Governance OS is building the first locally-designed unified governance
              operating system — a Governance Intelligence layer for government agencies and
              officials, and a Governance Participation layer for citizens.
            </p>
          </div>

          <div className="mt-16 grid gap-8 md:grid-cols-2">
            <div className="rounded-lg border border-[#E5E5E0] dark:border-zinc-800 bg-white dark:bg-zinc-900/50 p-8">
              <h3 className="text-sm font-bold uppercase tracking-[0.15em] text-neutral-900 dark:text-white">
                Citizen Layer
              </h3>
              <ul className="mt-6 space-y-3">
                {[
                  'Report public service failures',
                  'Propose community development projects',
                  'Track government accountability',
                ].map((feature) => (
                  <li key={feature} className="flex gap-3">
                    <span className="text-neutral-600 dark:text-zinc-400">→</span>
                    <span className="text-[#1A1A1A] dark:text-gray-100">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-lg border border-[#E5E5E0] dark:border-zinc-800 bg-white dark:bg-zinc-900/50 p-8">
              <h3 className="text-sm font-bold uppercase tracking-[0.15em] text-neutral-900 dark:text-white">
                Government Intelligence Layer
              </h3>
              <ul className="mt-6 space-y-3">
                {[
                  'Real-time civic signal synthesis',
                  'AI-prioritised issue escalation',
                  'LGA zone health mapping',
                ].map((feature) => (
                  <li key={feature} className="flex gap-3">
                    <span className="text-neutral-600 dark:text-zinc-400">→</span>
                    <span className="text-[#1A1A1A] dark:text-gray-100">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Pipeline flow diagram — from tarie-pipeline component */}
          <div className="mt-16">
            <TariePipelineFlow />
          </div>
        </ProseSection>
      </section>

      {/* ─── Section 5: Ongoing Learning ─── */}
      <section id="learning" className="py-24 md:py-32">
        <ProseSection>
          <p className="text-xs uppercase tracking-[0.15em] text-neutral-500 dark:text-zinc-400">
            Ongoing Learning
          </p>
          <h2 className="mt-4 text-3xl font-bold leading-[1.2] text-[#1A1A1A] dark:text-white md:text-4xl">
            We&apos;re building in new territory.
          </h2>
          <p className="mt-8 text-lg leading-[1.75] text-[#1A1A1A] dark:text-gray-100">
            Tarié operates in an entirely new terrain. Market positioning continues to evolve —
            acquisition will involve local channels: radio stations, billboards, community
            leaders, and grassroots organizing where citizen frustration is highest.
          </p>

          <div className="mt-12 grid gap-6 sm:grid-cols-3">
            {[
              { title: 'Pilot',       sub: 'Delta State, 25 LGAs',        status: 'Active conversations', color: 'bg-green-500'  },
              { title: 'Fundraising', sub: 'Applying to accelerators',    status: 'In progress',          color: 'bg-yellow-500' },
              { title: 'Elections',   sub: 'Strategic window entry prep', status: 'Strategic window',     color: 'bg-blue-500'   },
            ].map((card) => (
              <div
                key={card.title}
                className="rounded-lg border border-[#E5E5E0] dark:border-zinc-800 bg-white dark:bg-zinc-900/50 p-6"
              >
                <div className="flex items-center gap-2 mb-2">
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
        </ProseSection>
      </section>
    </>
  )
}
