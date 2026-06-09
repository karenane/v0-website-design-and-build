'use client'

import Image from 'next/image'
import Link from 'next/link'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { DashboardStack } from '@/components/dashboard-stack'
import { TarieNavigation } from '@/components/tarie-navigation'
import { useState, useEffect } from 'react'

export default function TarieWorkPage() {
  const [activeSection, setActiveSection] = useState('overview')

  useEffect(() => {
    const handleScroll = () => {
      const sections = [
        'overview',
        'problem',
        'systems-problem',
        'innovation',
        'the-bet',
        'the-product',
        'mobile-app',
        'what-was-built',
        'ongoing-learning',
      ]

      for (const section of sections) {
        const element = document.getElementById(section)
        if (element) {
          const rect = element.getBoundingClientRect()
          if (rect.top <= 150) {
            setActiveSection(section)
          }
        }
      }
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <div className="flex min-h-screen flex-col bg-[#FAFAF9]">
      <SiteHeader />
      <TarieNavigation activeSection={activeSection} />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="border-b-4 border-[#7C3AED]">
          <div className="mx-auto max-w-7xl px-6 py-20 md:py-28 lg:px-10">
            <Link
              href="/work"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              <ArrowLeft className="size-4" />
              Back to work
            </Link>

            <div className="mt-12 grid gap-12 lg:grid-cols-2">
              {/* Left: Metadata */}
              <div>
                {/* Tags */}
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
                      className="inline-block rounded-full border border-[#7C3AED] px-3 py-1.5 text-xs font-medium text-[#7C3AED]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Title */}
                <h1 className="mt-8 text-4xl font-bold leading-[1.1] text-[#1A1A1A] md:text-5xl">
                  Tarié — Africa&apos;s first citizen-government digital system,
                  powered by AI
                </h1>

                {/* Role & Timeline */}
                <div className="mt-12 space-y-4">
                  <div>
                    <p className="text-xs uppercase tracking-[0.15em] text-[#7C3AED]">
                      Role
                    </p>
                    <p className="mt-1 text-lg font-medium text-[#1A1A1A]">
                      Founder · End-to-End Product Designer · Systems Thinker ·
                      Design Engineer
                    </p>
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-[0.15em] text-[#7C3AED]">
                      Timeline
                    </p>
                    <p className="mt-1 text-lg font-medium text-[#1A1A1A]">
                      2025 – Present
                    </p>
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-[0.15em] text-[#7C3AED]">
                      Status
                    </p>
                    <div className="mt-1 flex items-center gap-2">
                      <span className="inline-block size-2.5 rounded-full bg-green-500"></span>
                      <p className="text-lg font-medium text-[#1A1A1A]">
                        Pilot Active — Delta State, Nigeria
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right: Hero Image */}
              <div className="flex items-center justify-center">
                <div className="overflow-hidden rounded-2xl border border-gray-300 shadow-lg">
                  <Image
                    src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Overview_Governance%20Intelligence-Dh3uYXMJM0p6Q5UhwUGstyU7pz0Jt9.png"
                    alt="Tarié Governance Intelligence dashboard — executive overview"
                    width={2480}
                    height={1500}
                    className="h-auto w-full object-cover"
                    priority
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section 1: Overview */}
        <section id="overview" className="py-24 md:py-32">
          <div className="mx-auto max-w-3xl px-6 lg:px-10">
            <div className="mb-16 grid grid-cols-2 gap-8 md:grid-cols-4">
              {[
                { value: '240M+', label: "Nigeria's population" },
                { value: '774', label: 'Local Government Areas' },
                { value: '35%', label: 'Population under 35' },
                { value: '8,809', label: 'Wards' },
              ].map((stat) => (
                <div key={stat.label}>
                  <p className="text-3xl font-bold text-[#7C3AED] md:text-4xl">
                    {stat.value}
                  </p>
                  <p className="mt-2 text-sm text-gray-600">{stat.label}</p>
                </div>
              ))}
            </div>

            <p className="text-lg leading-relaxed text-[#1A1A1A]">
              Through modernizing governance infrastructure, over 200 million
              people can have direct, modernized channels to influence policies
              that affect their everyday lives — propose, track, and verify
              development projects for their communities, and communicate with
              their elected government officials through the Tarié Governance
              OS.
            </p>
          </div>
        </section>

        {/* Section 2: Problem Statement */}
        <section id="problem" className="py-24 md:py-32">
          <div className="mx-auto max-w-3xl px-6 lg:px-10">
            <p className="text-xs uppercase tracking-[0.15em] text-[#7C3AED]">
              The Problem
            </p>

            <blockquote className="mt-8 border-l-4 border-[#7C3AED] pl-6 text-2xl italic text-[#7C3AED] md:text-3xl">
              How can Africans move past the aftermath of colonialism and design
              governance systems that work for everyone inside them?
            </blockquote>

            <div className="mt-12 space-y-6 text-lg leading-relaxed text-[#1A1A1A]">
              <p>
                Nigeria&apos;s democratic institutions are failing — not because
                of bad leaders alone, but because the infrastructure connecting
                citizens to governance was never built. Inherited from a colonial
                era designed for extraction, not participation, this gap has
                persisted across administrations, parties, and decades. The
                problem is structural and systemic. So is our solution.
              </p>
              <p>
                Growing up in Niger Delta — the oil capital of Nigeria, yet one
                of its most underdeveloped regions — I saw firsthand how the
                distance between a local community&apos;s needs and a federal
                policy office isn&apos;t just miles. It&apos;s a complete absence
                of functional infrastructure.
              </p>
            </div>
          </div>
        </section>

        {/* Section 3: The Systems Problem */}
        <section id="systems-problem" className="py-24 md:py-32">
          <div className="mx-auto max-w-7xl px-6 lg:px-10">
            <p className="text-xs uppercase tracking-[0.15em] text-[#7C3AED]">
              The Systems Problem
            </p>

            <h2 className="mt-4 text-3xl font-bold leading-[1.1] text-[#1A1A1A] md:text-4xl">
              A democracy that functions at the top — and is inaudible at the
              bottom.
            </h2>

            <div className="mt-16 grid gap-8 lg:grid-cols-3">
              {[
                {
                  num: '01',
                  title: 'The System Problem',
                  body: `All founding principle states that democracy requires a system that guarantees the people the right to freely determine their own destiny. In Nigeria—Africa's largest democracy made up of over 240m+ people, 36 states, 774 LGA and 8809 wards—that right exists on paper. In practice, it is obstructed by a governance system that was never designed to transmit citizen voice upward or government accountability downward. This is a failure of outdated infrastructure, that doesn't account for Nigeria's Evolving citizen population and a digital world.

Nigeria's governance framework was inherited from a colonial administration and remains fundamentally unchanged from colonial-era systems established over 80 years ago—a system originally designed for extraction and top-down control—not participation.

In the decades since independence, the political systems have changed hands repeatedly, but the underlying architecture has remained largely unchanged. There is still no standardized, real-time mechanism through which citizens can communicate with their representatives, no official channel to report public service failures, and no public database capable of tracking how government performs against citizen needs. The result is a democracy that functions at the top but is effectively inaudible at the bottom.

This structural silence has consequences. With a population exceeding 240 million—the majority of whom are under 35, digitally connected, and increasingly politically aware—the gap between the governed and their government grows wider each year.`,
                },
                {
                  num: '02',
                  title: 'The Citizen Problem',
                  body: `While technology has transformed how citizens communicate, work, and access services globally, the architecture linking citizens to their government persists largely untouched. This isn't a resource problem or a leadership problem—it is a systems problem.

Young Nigerians organize online, protest on streets, and share evidence of governance failure across social media. But none of that energy feeds back into the institutions responsible for change. It evaporates. The frustration accumulates.

And the cycle repeats.`,
                },
                {
                  num: '03',
                  title: 'The Officials Problem',
                  body: `Government officials operate within inherited frameworks they were born into— not trained to interrogate or improve them.

They're sandwiched between the failing and rigid systems and the citizens who believe they aren't doing their jobs. This isn't an indictment of individuals. It's an indictment of systems we haven't invested in. Nigerians debate endlessly about which president was worse — but the pattern persists across administrations, across decades. The problem isn't only the people. It's the infrastructure they're operating inside.`,
                },
              ].map((card) => (
                <div
                  key={card.num}
                  className="rounded-xl bg-[#0F0F0F] p-8 text-white"
                >
                  <p className="text-2xl font-bold text-[#7C3AED]">
                    {card.num}
                  </p>
                  <h3 className="mt-4 text-xl font-bold">{card.title}</h3>
                  <p className="mt-4 leading-relaxed text-gray-300">
                    {card.body}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-16 rounded-xl bg-gray-100 p-8 md:p-12">
              <p className="text-xs uppercase tracking-[0.15em] text-[#7C3AED]">
                The Result and Current State of Governance in Africa
              </p>
              <h3 className="mt-4 text-2xl font-bold text-[#1A1A1A]">
                This structural misalignment ensures that even well-intentioned
                policies fail because the &quot;connective tissue&quot; between
                the state and its people is severed—doesn&apos;t exist.
              </h3>
              <p className="mt-6 leading-relaxed text-gray-700">
                This governance infrastructure gap directly drives
                Nigeria&apos;s compounding crises. Poverty persists not because
                solutions don&apos;t exist, but because wealth extraction flows
                outward from African economies rather than circulating within
                them. Inequality deepens because those making redistribution
                decisions lack direct insight into actual community needs and
                priorities. Women, youth, rural communities, and informal
                workers—those most vulnerable to systemic failures—have no
                credible channel to shape policies affecting their survival.
              </p>
              <p className="mt-4 leading-relaxed text-gray-700">
                Nigeria&apos;s declining voter turnout, widespread civic
                disengagement among youth, and the persistence of corruption
                despite repeated anti-corruption campaigns all point to the same
                diagnosis: citizens have no reliable infrastructure for
                participation, and government has no reliable infrastructure for
                direct communications. Institutions that citizens cannot reach,
                cannot influence, and cannot hold accountable are institutions
                that lose trust and eventually, lose legitimacy altogether.
              </p>
            </div>
          </div>
        </section>

        {/* Section 4: The Innovation */}
        <section id="innovation" className="py-24 md:py-32">
          <div className="mx-auto max-w-3xl px-6 lg:px-10">
            <p className="text-xs uppercase tracking-[0.15em] text-[#7C3AED]">
              The Innovation
            </p>

            <h2 className="mt-4 text-3xl font-bold leading-[1.1] text-[#1A1A1A] md:text-4xl">
              Fixing the root cause by building the layer that was never built.
            </h2>

            <div className="mt-12 space-y-6 text-lg leading-relaxed text-[#1A1A1A]">
              <p>
                Tarié Governance OS is building the first locally-designed
                unified governance operating system, something for everyone in
                the system—a Governance Intelligence layer for government
                agencies and officials, and a Governance Participation layer for
                citizens.
              </p>
              <p>
                Our Citizen Engagement Platform gives every Nigerian—regardless
                of literacy level, geography, or income—a direct, structured
                channel to report issues, propose development projects for their
                communities, track government accountability, and contribute
                their voices to the decisions that shape their lives.
              </p>
            </div>
          </div>
        </section>

        {/* Section 5: The Bet (placeholder for now) */}
        <section id="the-bet" className="py-24 md:py-32">
          <div className="mx-auto max-w-3xl px-6 lg:px-10">
            <p className="text-xs uppercase tracking-[0.15em] text-[#7C3AED]">
              The Bet
            </p>
            <h2 className="mt-4 text-3xl font-bold text-[#1A1A1A]">
              [The Bet section]
            </h2>
            <p className="mt-6 text-gray-600">[Content to be provided]</p>
          </div>
        </section>

        {/* Section 6: The Product Showcase */}
        <section id="the-product" className="py-24 md:py-32">
          <div className="mx-auto max-w-3xl px-6 lg:px-10">
            <p className="text-xs uppercase tracking-[0.15em] text-[#7C3AED]">
              The Product
            </p>

            <h2 className="text-3xl font-bold leading-[1.1] text-[#1A1A1A] md:text-4xl">
              Governance Intelligence Dashboard
            </h2>

            <p className="mt-4 text-lg text-gray-700">
              A role-specific intelligence layer for federal, state, and local
              government — delivering AI-synthesised civic signal from Delta
              State&apos;s citizen network.
            </p>
          </div>

          {/* Dashboard Stack Component */}
          <div className="mt-16">
            <DashboardStack />
          </div>
        </section>

        {/* Section 7: Mobile App */}
        <section id="mobile-app" className="py-24 md:py-32">
          <div className="mx-auto max-w-7xl px-6 lg:px-10">
            <div className="mx-auto max-w-3xl">
              <p className="text-xs uppercase tracking-[0.15em] text-[#7C3AED]">
                The Citizen App
              </p>

              <h2 className="mt-4 text-3xl font-bold leading-[1.1] text-[#1A1A1A] md:text-4xl">
                Governance in your pocket.
              </h2>

              <p className="mt-4 text-lg text-gray-700">
                A consumer-grade governance participation app built for every
                Nigerian— regardless of literacy level, geography, or income.
              </p>

              <p className="mt-2 text-lg font-semibold text-[#1A1A1A]">
                Report. Track. Engage.
              </p>
            </div>

            {/* Mobile screens grid */}
            <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <div
                  key={i}
                  className="flex items-center justify-center rounded-lg bg-gray-200 p-8"
                >
                  <div className="aspect-[9/16] w-full rounded-2xl border-8 border-gray-800 bg-gray-100 flex items-center justify-center text-gray-500">
                    <span>mobile_{i.toString().padStart(2, '0')}.png</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Section 8: What Was Built */}
        <section id="what-was-built" className="py-24 md:py-32">
          <div className="mx-auto max-w-7xl px-6 lg:px-10">
            <div className="mx-auto max-w-3xl">
              <p className="text-xs uppercase tracking-[0.15em] text-[#7C3AED]">
                What Was Built
              </p>

              <h2 className="mt-4 text-3xl font-bold leading-[1.1] text-[#1A1A1A] md:text-4xl">
                End-to-end, from systems thinking to shipped prototype.
              </h2>
            </div>

            {/* Tabs */}
            <div className="mt-12">
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {[
                  {
                    title: 'Systems Design & Strategy',
                    body: 'Breaking down a structural systems problem into an actionable product roadmap — identifying the key stakeholders, mapping the system\'s failure points, and defining how technology could intervene and for whom.',
                  },
                  {
                    title: 'Product Management',
                    body: 'Applied first-principles thinking and systems thinking to define the problem scope, prioritize the MVP, and sequence what gets built and why.',
                  },
                  {
                    title: 'Design Engineering',
                    body: 'Built the prototype using AI-assisted design and development tools — translating governance logic into working product flows.',
                  },
                  {
                    title: 'Product Marketing & Systems Thinking',
                    body: 'Developed the positioning and communication strategy grounded in civic education — because ignorance of how the system truly works has historically benefited those in power.',
                  },
                ].map((tab) => (
                  <div
                    key={tab.title}
                    className="rounded-xl border border-gray-300 p-6"
                  >
                    <h3 className="font-bold text-[#1A1A1A]">{tab.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-gray-600">
                      {tab.body}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Placeholder sections */}
            <div className="mt-12 space-y-8">
              <div className="rounded-xl border-2 border-dashed border-gray-300 p-12 text-center">
                <p className="text-gray-500">
                  [INSERT TARIÉ DASHBOARD SCREENS / PROTOTYPE IMAGES]
                </p>
                <p className="mt-2 text-sm text-gray-400">
                  Governance Intelligence Dashboard — Tarié, 2024
                </p>
              </div>

              <div className="rounded-xl border-2 border-dashed border-gray-300 p-12 text-center">
                <p className="text-gray-500">[INSERT DESIGN SYSTEM DETAILS]</p>
              </div>
            </div>
          </div>
        </section>

        {/* Section 9: Ongoing Learning */}
        <section id="ongoing-learning" className="py-24 md:py-32">
          <div className="mx-auto max-w-7xl px-6 lg:px-10">
            <div className="mx-auto max-w-3xl">
              <p className="text-xs uppercase tracking-[0.15em] text-[#7C3AED]">
                Ongoing Learning
              </p>

              <h2 className="mt-4 text-3xl font-bold leading-[1.1] text-[#1A1A1A] md:text-4xl">
                We&apos;re building in new territory.
              </h2>

              <p className="mt-6 text-lg leading-relaxed text-[#1A1A1A]">
                Tarié operates in an entirely new terrain. Market positioning
                continues to evolve — acquisition will involve local channels:
                radio stations, billboards, social media influencers, and
                community leaders. Communication, growth, and retention strategy
                will be determined as real users engage with the product. What
                we know is the problem. The market will teach us the rest.
              </p>
            </div>

            {/* Status cards */}
            <div className="mt-12 grid gap-6 sm:grid-cols-3">
              {[
                {
                  title: 'Pilot',
                  sub: 'Delta State, 25 LGAs',
                  status: 'Active conversations',
                  dot: 'bg-green-500',
                },
                {
                  title: 'Fundraising',
                  sub: 'Applying to accelerators & incubators',
                  status: 'In progress',
                  dot: 'bg-yellow-500',
                },
                {
                  title: 'Elections',
                  sub: 'Nigeria General Elections Jan/Feb 2027',
                  status: 'Strategic window',
                  dot: 'bg-blue-500',
                },
              ].map((card) => (
                <div
                  key={card.title}
                  className="rounded-xl border border-gray-300 p-6"
                >
                  <h3 className="text-lg font-bold text-[#1A1A1A]">
                    {card.title}
                  </h3>
                  <p className="mt-2 text-sm text-gray-600">{card.sub}</p>
                  <div className="mt-4 flex items-center gap-2">
                    <span className={`inline-block size-2.5 rounded-full ${card.dot}`}></span>
                    <p className="text-xs font-medium uppercase tracking-wider text-gray-600">
                      {card.status}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Footer Navigation */}
        <section className="border-t border-gray-300 py-12">
          <div className="mx-auto max-w-7xl px-6 lg:px-10">
            <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
              <Link
                href="/work"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#7C3AED] transition-colors hover:opacity-80"
              >
                <ArrowLeft className="size-4" />
                Back to Work
              </Link>

              <Link
                href="/work/comms"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#7C3AED] transition-colors hover:opacity-80"
              >
                Next: COMMS
                <ArrowRight className="size-4" />
              </Link>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  )
}
