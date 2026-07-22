import type { Metadata } from 'next'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { LogoBar } from '@/components/logo-bar'
import { SocialProof } from '@/components/social-proof'
import { ExperienceFaq } from '@/components/experience-faq'
import { FeaturedWork } from '@/components/featured-work'
import { DesignPhilosophy } from '@/components/design-philosophy'
import { TechStack } from '@/components/tech-stack'
import { MarkerHighlight } from '@/components/marker-highlight'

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
        {/* Hero + trusted by */}
        <section className="border-b border-border">
          <div className="mx-auto max-w-7xl px-6 py-16 md:py-24 lg:px-10">
            <h1 className="mx-auto max-w-4xl text-balance text-center font-heading text-4xl font-bold leading-[1.1] tracking-tight text-foreground sm:text-5xl md:text-6xl">
              7+ years of shipping 0→1 products, at the intersection of{' '}
              <MarkerHighlight>design</MarkerHighlight>,{' '}
              <MarkerHighlight>strategy</MarkerHighlight> and{' '}
              <MarkerHighlight>business</MarkerHighlight>.
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-pretty text-center text-lg leading-relaxed text-muted-foreground">
              Product design and systems work scaled to 15M+ users across West
              Africa, the Middle East, and North America, spanning financial
              institutions, crypto, automotive, e-commerce, and AI.
            </p>
            <div className="mt-16 flex flex-col items-center justify-center gap-8 border-t border-border pt-12 lg:flex-row lg:gap-10">
              <LogoBar />
              <div aria-hidden className="hidden h-8 w-px bg-border lg:block" />
              <SocialProof />
            </div>
          </div>
        </section>

         {/* Selected work */}
         <FeaturedWork />

         {/* Work experience — company names */}
         <ExperienceFaq />

         {/* Design philosophy — editorial long-form */}
         <DesignPhilosophy />

         {/* Tech stack (merged capabilities) */}
         <TechStack />
      </main>
      <SiteFooter />
    </div>
  )
}
