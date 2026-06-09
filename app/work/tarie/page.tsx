'use client'

import Image from 'next/image'
import Link from 'next/link'
import { ArrowLeft, X, ChevronLeft } from 'lucide-react'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { DashboardStack } from '@/components/dashboard-stack'
import { TarieNavigation } from '@/components/tarie-navigation'
import { TarieHero } from '@/components/tarie-hero'
import { CaseStudyBody } from '@/components/tarie-body'
import { useState, useEffect } from 'react'

export default function TarieWorkPage() {
  const [activeSection, setActiveSection] = useState('overview')
  const [navOpen, setNavOpen] = useState(false)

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
      
      {/* Desktop fixed side navigation */}
      <div className="hidden lg:flex">
        <nav className="fixed left-0 top-20 z-40 w-56 border-r border-[#E5E5E0] bg-[#FAFAF9] px-6 py-8 min-h-screen">
          <div className="space-y-1">
            {[
              { id: 'overview', label: 'Overview' },
              { id: 'problem', label: 'Problem Statement' },
              { id: 'systems-problem', label: 'The Systems Problem' },
              { id: 'innovation', label: 'The Innovation' },
              { id: 'the-bet', label: 'The Bet' },
              { id: 'the-product', label: 'The Product' },
              { id: 'mobile-app', label: 'The Mobile App' },
              { id: 'what-was-built', label: 'What Was Built' },
              { id: 'ongoing-learning', label: 'Ongoing Learning' },
            ].map((section) => (
              <button
                key={section.id}
                onClick={() => {
                  const el = document.getElementById(section.id)
                  el?.scrollIntoView({ behavior: 'smooth' })
                }}
                className={`block w-full text-left py-2.5 px-3 text-sm font-medium transition-colors rounded ${
                  activeSection === section.id
                    ? 'bg-neutral-100 border-l-3 border-neutral-900 text-neutral-900'
                    : 'text-[#666] hover:text-[#1A1A1A]'
                }`}
              >
                {section.label}
              </button>
            ))}
          </div>
        </nav>

        {/* Main content with left offset */}
        <main className="flex-1 ml-56">
          <TariePageContent />
        </main>
      </div>

      {/* Mobile layout */}
      <div className="lg:hidden">
        <TarieNavigation activeSection={activeSection} />
        <main className="flex-1">
          <TariePageContent />
        </main>
      </div>

      <SiteFooter />
    </div>
  )
}

function TariePageContent() {
  return (
    <>
      {/* Hero Section with TarieHero Component */}
      <section className="border-b-2 border-neutral-200">
        <div className="mx-auto max-w-7xl px-6 py-20 md:py-28 lg:px-10">
          <Link
            href="/work"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#666] transition-colors hover:text-[#1A1A1A]"
          >
            <ArrowLeft className="size-4" />
            Back to work
          </Link>

          <TarieHero>
            <div className="mt-12">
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
                    className="inline-block rounded-full border border-neutral-300 px-3 py-1.5 text-xs font-medium text-neutral-700 dark:border-zinc-700 dark:text-zinc-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Title */}
              <h1 className="mt-8 text-4xl font-bold leading-[1.1] text-[#1A1A1A] dark:text-white md:text-5xl">
                Tarié — Africa&apos;s first citizen-government digital system,
                powered by AI
              </h1>

              {/* Role & Timeline */}
              <div className="mt-12 space-y-4">
                <div>
                  <p className="text-xs uppercase tracking-[0.15em] text-neutral-500 dark:text-zinc-400">
                    Role
                  </p>
                  <p className="mt-1 text-lg font-medium text-[#1A1A1A] dark:text-white">
                    Founder · End-to-End Product Designer · Systems Thinker ·
                    Design Engineer
                  </p>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-[0.15em] text-neutral-500 dark:text-zinc-400">
                    Timeline
                  </p>
                  <p className="mt-1 text-lg font-medium text-[#1A1A1A] dark:text-white">
                    2025 – Present
                  </p>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-[0.15em] text-neutral-500 dark:text-zinc-400">
                    Status
                  </p>
                  <div className="mt-1 flex items-center gap-2">
                    <span className="inline-block size-2.5 rounded-full bg-green-500"></span>
                    <p className="text-lg font-medium text-[#1A1A1A] dark:text-white">
                      Pilot Active — Delta State, Nigeria
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </TarieHero>

          {/* Hero Image */}
          <div className="mt-12 flex items-center justify-center lg:mt-0">
            <div className="overflow-hidden rounded-2xl border border-[#E5E5E0] shadow-lg">
              <Image
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Overview_Governance%20Intelligence-jNZ4BmlqLnKE68roCT9NQDyslblHLy.png"
                alt="Tarié Governance Intelligence dashboard — executive overview"
                width={2480}
                height={1500}
                className="h-auto w-full object-cover"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* Case Study Body Content */}
      <CaseStudyBody>
        {/* Section 1: Overview */}
        <section id="overview" className="py-24 md:py-32">
          <div className="mb-16 grid grid-cols-2 md:grid-cols-4 gap-6 bg-white dark:bg-zinc-900/50 border border-gray-200 dark:border-zinc-800/80 rounded-2xl p-8">
            {[
              { value: '240M+', label: "Nigeria's population" },
              { value: '774', label: 'Local Government Areas' },
              { value: '35%', label: 'Population under 35' },
              { value: '8,809', label: 'Wards' },
            ].map((stat) => (
              <div key={stat.label}>
                <p className="text-3xl md:text-4xl font-extrabold tracking-tight text-neutral-900 dark:text-white">
                  {stat.value}
                </p>
                <p className="mt-2 text-xs text-neutral-500 dark:text-zinc-400 font-medium">{stat.label}</p>
              </div>
            ))}
          </div>

          <p className="text-lg leading-[1.75] text-[#1A1A1A] dark:text-gray-100">
            Through modernizing governance infrastructure, over 200 million
            people can have direct, modernized channels to influence policies
            that affect their everyday lives — propose, track, and verify
            development projects for their communities, and communicate with
            their elected government officials through the Tarié Governance
            OS.
          </p>
        </section>

        {/* Section 2: Problem Statement */}
        <section id="problem" className="py-24 md:py-32">
          <p className="text-xs uppercase tracking-[0.15em] text-neutral-500 dark:text-zinc-400">
            The Problem
          </p>

          <blockquote className="mt-8 border-l-4 border-neutral-900 dark:border-white pl-6 text-2xl italic text-neutral-900 dark:text-white md:text-3xl">
            How can Africans move past the aftermath of colonialism and design
            governance systems that work for everyone inside them?
          </blockquote>

          <div className="mt-12 space-y-6 text-lg leading-[1.75] text-[#1A1A1A] dark:text-gray-100">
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
        </section>

        {/* Section 3: The Systems Problem */}
        <section id="systems-problem" className="py-24 md:py-32">
          <p className="text-xs uppercase tracking-[0.15em] text-neutral-500 dark:text-zinc-400">
            The Systems Problem
          </p>

          <h2 className="mt-4 text-3xl font-bold leading-[1.2] text-[#1A1A1A] dark:text-white md:text-4xl">
            A democracy that functions at the top — and is inaudible at the
            bottom.
          </h2>

          {/* Lead panel: The System Problem */}
          <div className="mt-12">
            <p className="text-lg leading-[1.75] text-[#1A1A1A] dark:text-gray-100">
              All founding principle states that democracy requires a system that guarantees the people the right to freely determine their own destiny. In Nigeria—Africa's largest democracy [...]
            </p>
            <p className="mt-6 text-lg leading-[1.75] text-[#1A1A1A] dark:text-gray-100">
              Nigeria's governance framework was inherited from a colonial administration and remains fundamentally unchanged from colonial-era systems established over 80 years ago—a system [...]
            </p>
            <p className="mt-6 text-lg leading-[1.75] text-[#1A1A1A] dark:text-gray-100">
              In the decades since independence, the political systems have changed hands repeatedly, but the underlying architecture has remained largely unchanged. There is still no standardi[...]
            </p>
            <p className="mt-6 text-lg leading-[1.75] text-[#1A1A1A] dark:text-gray-100">
              This structural silence has consequences. With a population exceeding 240 million—the majority of whom are under 35, digitally connected, and increasingly politically aware—th[...]
            </p>
          </div>

          {/* Supporting panels */}
          <div className="mt-16 grid gap-12 md:grid-cols-2">
            {/* The Citizen Problem */}
            <div className="border-t border-[#E5E5E0] dark:border-zinc-800 pt-12">
              <p className="text-xs uppercase tracking-[0.1em] text-[#888] dark:text-zinc-400">
                The Citizen Problem
              </p>
              <p className="mt-6 text-lg leading-[1.75] text-[#1A1A1A] dark:text-gray-100">
                While technology has transformed how citizens communicate, work, and access services globally, the architecture linking citizens to their government persists largely untouched. [...]
              </p>
              <p className="mt-4 text-lg leading-[1.75] text-[#1A1A1A] dark:text-gray-100">
                Young Nigerians organize online, protest on streets, and share evidence of governance failure across social media. But none of that energy feeds back into the institutions respo[...]
              </p>
              <p className="mt-4 text-lg leading-[1.75] text-[#1A1A1A] dark:text-gray-100">
                And the cycle repeats.
              </p>
            </div>

            {/* The Officials Problem */}
            <div className="border-t border-[#E5E5E0] dark:border-zinc-800 pt-12">
              <p className="text-xs uppercase tracking-[0.1em] text-[#888] dark:text-zinc-400">
                The Officials Problem
              </p>
              <p className="mt-6 text-lg leading-[1.75] text-[#1A1A1A] dark:text-gray-100">
                Government officials operate within inherited frameworks they were born into— not trained to interrogate or improve them.
              </p>
              <p className="mt-4 text-lg leading-[1.75] text-[#1A1A1A] dark:text-gray-100">
                They're sandwiched between the failing and rigid systems and the citizens who believe they aren't doing their jobs. This isn't an indictment of individuals. It's an indictment o[...]
              </p>
              <p className="mt-4 text-lg leading-[1.75] text-[#1A1A1A] dark:text-gray-100">
                The problem isn't only the people. It's the infrastructure they're operating inside.
              </p>
            </div>
          </div>

          {/* Result & Current State */}
          <div className="mt-16">
            <p className="text-xs uppercase tracking-[0.15em] text-neutral-500 dark:text-zinc-400">
              The Result and Current State of Governance in Africa
            </p>
            <p className="mt-6 text-lg leading-[1.75] text-[#1A1A1A] dark:text-gray-100">
              This structural misalignment ensures that even well-intentioned
              policies fail because the &quot;connective tissue&quot; between
              the state and its people is severed—doesn&apos;t exist. This governance infrastructure gap directly drives Nigeria&apos;s compounding crises. Poverty persists not because soluti[...]
            </p>
            <p className="mt-6 text-lg leading-[1.75] text-[#1A1A1A] dark:text-gray-100">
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
        </section>

        {/* Section 4: The Innovation */}
        <section id="innovation" className="py-24 md:py-32">
          <p className="text-xs uppercase tracking-[0.15em] text-neutral-500 dark:text-zinc-400">
            The Innovation
          </p>

          <h2 className="mt-4 text-3xl font-bold leading-[1.2] text-[#1A1A1A] dark:text-white md:text-4xl">
            Fixing the root cause by building the layer that was never built.
          </h2>

          <div className="mt-12 space-y-6 text-lg leading-[1.75] text-[#1A1A1A] dark:text-gray-100">
            <p>
              Tarié Governance OS is building the first locally-designed
              unified governance operating system — a Governance Intelligence
              layer for government agencies and officials, and a
              Governance Participation layer for citizens.
            </p>
            <p>
              Our Citizen Engagement Platform gives every Nigerian — regardless
              of literacy level, geography, or income — a direct, structured
              channel to report issues, propose development
              projects for their communities, track government accountability, and contribute their
              voices to the decisions that shape their lives.
            </p>
          </div>

          {/* Two-column diagram */}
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
                  'Communicate with elected officials',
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
                  'Role-specific intelligence feeds',
                ].map((feature) => (
                  <li key={feature} className="flex gap-3">
                    <span className="text-neutral-600 dark:text-zinc-400">→</span>
                    <span className="text-[#1A1A1A] dark:text-gray-100">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Section 5: The Bet */}
        <section id="the-bet" className="bg-[#0A0A0A] py-24 md:py-32 text-white">
          <div className="mx-auto max-w-3xl px-6 lg:px-10">
            <h2 className="text-4xl font-bold leading-[1.2] md:text-5xl">
              Governance is infrastructure. And infrastructure can be rebuilt.
            </h2>

            <div className="mt-12 space-y-6 text-lg leading-[1.75]">
              <p>
                In 5–10 years, the data Tarié generates compounds into something unprecedented: an empirical foundation for reimagining governance — designed by Africans, for Africans, backe[...]
              </p>
              <p>
                Our impact will be measured not just in downloads or active users, but in the quality of civic signal generated: how many citizens are reporting, what categories of public failure[...]
              </p>
            </div>
          </div>
        </section>

        {/* Section 6: The Product Showcase */}
        <section id="the-product" className="py-24 md:py-32">
          <div className="mb-16">
            <p className="text-xs uppercase tracking-[0.15em] text-neutral-500 dark:text-zinc-400">
              The Product
            </p>

            <h2 className="mt-4 text-3xl font-bold leading-[1.2] text-[#1A1A1A] dark:text-white md:text-4xl">
              Governance Intelligence Dashboard
            </h2>

            <p className="mt-4 text-lg leading-[1.75] text-[#1A1A1A] dark:text-gray-100">
              A role-specific intelligence layer for federal, state, and local
              government — delivering AI-synthesised civic signal from Delta
              State&apos;s citizen network.
            </p>
          </div>

          {/* Dashboard Stack Component */}
          <DashboardStack />
        </section>

        {/* Section 7: Mobile App */}
        <section id="mobile-app" className="py-24 md:py-32">
          <div className="mx-auto max-w-7xl px-6 lg:px-10">
            <div className="mx-auto max-w-3xl mb-16">
              <p className="text-xs uppercase tracking-[0.15em] text-neutral-500 dark:text-zinc-400">
                The Citizen App
              </p>

              <h2 className="mt-4 text-3xl font-bold leading-[1.2] text-[#1A1A1A] dark:text-white md:text-4xl">
                Governance in your pocket.
              </h2>

              <p className="mt-4 text-lg leading-[1.75] text-[#1A1A1A] dark:text-gray-100">
                A consumer-grade civic app built for every Nigerian — regardless of literacy
                level, geography, or income.
              </p>

              <p className="mt-2 text-lg font-semibold text-[#1A1A1A] dark:text-white">
                Report. Track. Engage.
              </p>
            </div>

            {/* Mobile screens grid */}
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {[
                { i: 1, src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/mobile_01-zLhP6QiXXFiFfpfKtbSls184mSBXy3.png' },
                { i: 2, src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/mobile_02-Hnbi7EDynaxYN27dC0XCGkOZHRb639.png' },
                { i: 3, src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/mobile_03-XTk9fmZUw6uUtOTaQxWVZJgr78h1qv.png' },
                { i: 4, src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/mobile_04-23OfgW81uAWrZMK2UjpkenBTuf2MGx.png' },
                { i: 5, src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/mobile_05-NgxacODIAXcbHtk0OaxYFVa5pg9kKW.png' },
                { i: 6, src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/mobile_06-FNCZXyhh27tUJp5rlDaptgs8iMHTGa.png' },
              ].map(({ i, src }) => (
                <div key={i} className="flex items-center justify-center">
                  <div className="relative w-full aspect-[9/16] rounded-3xl border-8 border-gray-900 bg-white shadow-lg overflow-hidden">
                    <Image
                      src={src}
                      alt={`Mobile screen ${i}`}
                      fill
                      className="object-cover"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Section 8: What Was Built */}
        <section id="what-was-built" className="py-24 md:py-32">
          <p className="text-xs uppercase tracking-[0.15em] text-neutral-500 dark:text-zinc-400">
            My Role
          </p>

          <h2 className="mt-4 text-3xl font-bold leading-[1.2] text-[#1A1A1A] dark:text-white md:text-4xl">
            End-to-end, from systems thinking to shipped prototype.
          </h2>

          {/* Tabs */}
          <div className="mt-12 grid gap-6 sm:grid-cols-2">
            {[
              {
                title: 'Systems Design & Strategy',
                body: 'Breaking down a structural systems problem into an actionable product roadmap — identifying the key stakeholders, mapping the system\'s failure points, and defining how[...]',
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
                body: 'Developed the positioning and communication strategy grounded in civic education — because ignorance of how the system truly works has historically benefited those in p[...]',
              },
            ].map((tab) => (
              <div key={tab.title} className="rounded-lg border border-[#E5E5E0] dark:border-zinc-800 bg-white dark:bg-zinc-900/50 p-8">
                <h3 className="text-lg font-bold text-[#1A1A1A] dark:text-white">{tab.title}</h3>
                <p className="mt-4 text-base leading-[1.75] text-[#1A1A1A] dark:text-gray-100">
                  {tab.body}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Section 9: Ongoing Learning */}
        <section id="ongoing-learning" className="py-24 md:py-32">
          <p className="text-xs uppercase tracking-[0.15em] text-neutral-500 dark:text-zinc-400">
            Ongoing Learning
          </p>

          <h2 className="mt-4 text-3xl font-bold leading-[1.2] text-[#1A1A1A] dark:text-white md:text-4xl">
            We're building in new territory.
          </h2>

          <p className="mt-8 text-lg leading-[1.75] text-[#1A1A1A] dark:text-gray-100">
            Tarié operates in an entirely new terrain. Market positioning continues to evolve — acquisition will involve local channels: radio stations, billboards, social media influencers,[...]
          </p>

          {/* Status cards */}
          <div className="mt-12 grid gap-6 sm:grid-cols-3">
            {[
              {
                title: 'Pilot',
                sub: 'Delta State, 25 LGAs',
                status: 'Active conversations',
                color: 'bg-green-500',
              },
              {
                title: 'Fundraising',
                sub: 'Applying to accelerators & incubators',
                status: 'In progress',
                color: 'bg-yellow-500',
              },
              {
                title: 'Elections',
                sub: 'Nigeria General Elections Jan/Feb 2027',
                status: 'Strategic window',
                color: 'bg-blue-500',
              },
            ].map((card) => (
              <div key={card.title} className="rounded-lg border border-[#E5E5E0] dark:border-zinc-800 bg-white dark:bg-zinc-900/50 p-6">
                <div className="flex items-center gap-2 mb-2">
                  <span className={`inline-block size-2 rounded-full ${card.color}`}></span>
                  <p className="text-xs uppercase tracking-[0.1em] text-[#888] dark:text-zinc-400">
                    {card.status}
                  </p>
                </div>
                <h3 className="text-xl font-bold text-[#1A1A1A] dark:text-white">
                  {card.title}
                </h3>
                <p className="mt-2 text-sm text-[#666] dark:text-zinc-400">{card.sub}</p>
              </div>
            ))}
          </div>
        </section>
      </CaseStudyBody>

      {/* Footer Navigation */}
      <section className="border-t border-[#E5E5E0] py-12">
        <div className="mx-auto max-w-3xl px-6 lg:px-10 flex items-center justify-between">
          <Link
            href="/work"
            className="flex items-center gap-1.5 text-sm font-medium text-neutral-900 dark:text-white hover:text-neutral-700 dark:hover:text-gray-300"
          >
            ← Back to Work
          </Link>
          <Link
            href="/work/comms"
            className="flex items-center gap-1.5 text-sm font-medium text-neutral-900 dark:text-white hover:text-neutral-700 dark:hover:text-gray-300"
          >
            Next: COMMS →
          </Link>
        </div>
      </section>
    </>
  )
}
