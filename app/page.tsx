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
    "Founder & CEO of Tarié, building Africa's first AI-powered governance intelligence infrastructure. Seven years scaling products for 10M+ users across fintech, crypto, automotive, e-commerce, and AI.",
}

const stats = [
  { value: '10M+', label: 'users reached across 3 regions' },
  { value: '7 yrs', label: 'scaling products in hard markets' },
  { value: 'Tarié', label: 'founder & CEO, governance AI' },
]

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <SiteHeader />
      <main className="flex-1">
        <SplitHero
          eyebrow="Founder & Product Leader · Systems Thinker"
          title={
            <>
              I find the structural failures others overlook — then design and
              build the systems to fix them.
            </>
          }
          body={
            <p>
              Founder &amp; CEO of Tarié, building Africa&apos;s first
              AI-powered governance intelligence infrastructure. Seven years
              scaling products for 10M+ users across fintech, crypto,
              automotive, e-commerce, and AI.
            </p>
          }
          image="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/SBC-3%202-lprf3AQbCZ9GpZqPmBYj0svh2fG6ip.jpg"
          imageAlt="Portrait of Karen Iyakoregha"
          primaryCta={{ label: 'See My Work', href: '/work' }}
          secondaryCta={{ label: 'Get in touch', href: '/contact' }}
        />

        {/* Stats divider */}
        <section className="border-y border-border bg-secondary/40">
          <div className="mx-auto grid max-w-6xl grid-cols-1 divide-y divide-border px-6 sm:grid-cols-3 sm:divide-x sm:divide-y-0 lg:px-10">
            {stats.map((stat) => (
              <div key={stat.label} className="px-2 py-8 sm:px-6">
                <p className="font-heading text-3xl font-bold tracking-tight text-foreground">
                  {stat.value}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Intro: portrait beside text */}
        <section className="bg-background py-20 lg:py-28">
          <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-6 lg:grid-cols-[0.85fr_1fr] lg:gap-16 lg:px-10">
            <div className="relative order-2 aspect-[4/5] overflow-hidden rounded-2xl border border-border bg-accent/30 lg:order-1">
              <Image
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/SBC-2%202-YLajzT530KXEXYSiwyC5WzXpnmNoch.jpg"
                alt="Portrait of Karen Iyakoregha"
                fill
                sizes="(max-width: 1024px) 100vw, 45vw"
                className="object-cover object-top"
              />
            </div>
            <div className="order-1 lg:order-2">
              <p className="text-xs font-medium uppercase tracking-[0.22em] text-muted-foreground">
                Hi, I&apos;m Karenane — call me Karen
              </p>
              <h2 className="mt-5 text-balance font-heading text-3xl font-bold leading-tight tracking-tight text-foreground md:text-4xl">
                Scaling products for 10M+ users — now redesigning governance
                itself.
              </h2>
              <p className="mt-6 text-pretty text-lg leading-relaxed text-foreground/90">
                My background is in scaling tech products across West Africa,
                the Middle East, and North America — financial institutions,
                crypto, automotive, e-commerce, and AI. I know what it takes to
                move fast in markets that don&apos;t forgive slow.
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
