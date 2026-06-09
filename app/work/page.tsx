import type { Metadata } from 'next'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { LogoBar } from '@/components/logo-bar'
import { SocialProof } from '@/components/social-proof'
import { ExperienceCarousel } from '@/components/experience-carousel'
import { FeaturedWork } from '@/components/featured-work'
import { TechStack } from '@/components/tech-stack'

export const metadata: Metadata = {
  title: 'Work — Karen Iyakoregha',
  description:
    'Product design and systems work scaled to 15M+ users across West Africa, the Middle East, and North America — spanning financial institutions, crypto, automotive, e-commerce, and AI.',
}

export default function WorkPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <SiteHeader />
      <main className="flex-1">
        {/* Hero */}
        <section className="border-b border-border">
          <div className="mx-auto max-w-7xl px-6 py-20 md:py-28 lg:px-10">
            <h1 className="max-w-4xl text-balance font-heading text-4xl font-bold leading-[1.05] tracking-tight text-foreground sm:text-5xl md:text-6xl">
              7+ years of shipping 0→1 products, at the intersection of design,
              strategy, business, and product.
            </h1>
            <p className="mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground">
              Product design and systems work scaled to 15M+ users across West
              Africa, the Middle East, and North America — spanning financial
              institutions, crypto, automotive, e-commerce, and AI.
            </p>
            <div className="mt-10">
              <SocialProof />
            </div>
          </div>
        </section>

        {/* Trusted by */}
        <LogoBar />

        {/* Selected work */}
        <FeaturedWork />

        {/* Work experience carousel */}
        <ExperienceCarousel />

        {/* Tech stack (merged capabilities) */}
        <TechStack />
      </main>
      <SiteFooter />
    </div>
  )
}
