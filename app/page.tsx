import type { Metadata } from 'next'
import Image from 'next/image'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { SplitHero } from '@/components/split-hero'
import { CareerArc } from '@/components/career-arc'
import { OutsideWork } from '@/components/outside-work'

export const metadata: Metadata = {
  title: 'Karen Iyakoregha — Founder & Product Leader',
  description:
    "Founder & CEO of Tarié, building Africa's first AI-powered governance intelligence infrastructure. Seven years scaling products for 15M+ users across fintech, crypto, automotive, e-commerce, and AI.",
}

const stats = [
  { value: '15M+', label: 'users reached' },
  { value: '3 regions', label: 'West Africa · Middle East · North America' },
  { value: '2 ventures', label: 'Tarié & Comms' },
  { value: '7 years', label: 'across tech ecosystems' },
]

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <SiteHeader />
      <main className="flex-1">
        <SplitHero
          eyebrow="AI Product Designer · Design Engineer · Product lead"
          title={
            <>
              I find the structural failures others overlook—then design and
              build the systems to fix them.
            </>
          }
          body={
            <p>
              AI Product Designer &amp; Design Engineer. Currently building
              Tarié, an AI-powered governance intelligence platform for Africa.
              Seven years scaling products for 15M+ users across fintech, crypto,
              automotive, e-commerce, and AI.
            </p>
          }
          image="/images/portrait-hero.jpg"
          imageAlt="Portrait of Karen Iyakoregha"
          primaryCta={{ label: 'See My Work', href: '/work' }}
          secondaryCta={{ label: 'Get in touch', href: '/contact' }}
        />

        {/* Stats divider — terracotta band, centered cells */}
        <section className="border-y border-white/10 bg-[var(--highlight)] dark:bg-[#b25533]">
          <div className="mx-auto grid max-w-6xl grid-cols-2 gap-px bg-white/15 lg:grid-cols-4">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="flex flex-col items-center bg-[var(--highlight)] px-4 py-10 text-center dark:bg-[#b25533]"
              >
                <p className="font-heading text-3xl font-bold tracking-tight text-white md:text-4xl">
                  {stat.value}
                </p>
                <p className="mx-auto mt-2 max-w-[13rem] text-sm leading-relaxed text-white/75">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Intro: portrait beside text */}
        <section className="bg-background py-20 md:py-28">
          <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-6 lg:grid-cols-[0.85fr_1fr] lg:gap-16 lg:px-10">
            <div className="relative order-2 aspect-[4/5] overflow-hidden rounded-2xl border border-border bg-accent/30 lg:order-1">
              <Image
                src="/images/portrait-intro.jpg"
                alt="Portrait of Karen Iyakoregha"
                fill
                sizes="(max-width: 1024px) 100vw, 45vw"
                className="object-cover object-top"
              />
            </div>
            <div className="order-1 lg:order-2">
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-highlight">
                Hi, I&apos;m Karenane, call me Karen
              </p>
              <h2 className="mt-5 text-balance font-heading text-3xl font-bold leading-tight tracking-tight text-foreground md:text-4xl">
                Scaling products for 15M+ users—now reimagining governance systems for Africa.
              </h2>
              <p className="mt-6 text-pretty text-lg leading-relaxed text-foreground/90">
                My background is in scaling tech products across West Africa,
                the Middle East, and North America: financial institutions,
                crypto, automotive, e-commerce, and AI.
              </p>
              <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">
                I&apos;m from a small town in the Niger Delta, building for
                Africa, currently based in Nigeria. I&apos;m open to product,
                strategy, and design roles.
              </p>
            </div>
          </div>
        </section>

        {/* Career arc */}
        <CareerArc />

        {/* Outside of work */}
        <OutsideWork />
      </main>
      <SiteFooter />
    </div>
  )
}
