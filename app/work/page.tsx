import type { Metadata } from 'next'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { LogoBar } from '@/components/logo-bar'
import { WorkCard } from '@/components/work-card'
import { FounderProjects } from '@/components/founder-projects'
import { SkillsSection } from '@/components/skills-section'
import { ExperienceTimeline } from '@/components/experience-timeline'
import { FeaturedWork } from '@/components/featured-work'
import { TechStack } from '@/components/tech-stack'
import { earlierWork } from '@/lib/site-data'

export const metadata: Metadata = {
  title: 'Work — Karen Iyakoregha',
  description:
    'Selected product design and systems work across fintech, crypto, automotive, e-commerce, and AI — from Kuda and Bundle to Invygo and Andela.',
}

export default function WorkPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <SiteHeader />
      <main className="flex-1">
        {/* Hero */}
        <section className="border-b border-border">
          <div className="mx-auto max-w-6xl px-6 py-20 md:py-28">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
              Selected Work
            </p>
            <h1 className="mt-6 max-w-4xl text-balance font-heading text-4xl font-bold leading-[1.05] tracking-tight text-foreground sm:text-5xl md:text-6xl">
              Seven years of shipping products in markets that don&apos;t forgive
              slow.
            </h1>
            <p className="mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground">
              Product design and systems work scaled to 10M+ users across West
              Africa, the Middle East, and North America — spanning financial
              institutions, crypto, automotive, e-commerce, and AI.
            </p>
          </div>
        </section>

        {/* Trusted by */}
        <LogoBar />

        {/* Selected work */}
        <FeaturedWork />

        {/* Founder projects */}
        <FounderProjects />

        {/* Earlier work bento */}
        <section className="border-t border-border bg-secondary/40">
          <div className="mx-auto max-w-6xl px-6 py-20 md:py-28">
            <div className="mb-12 flex flex-col gap-2">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
                Case Studies
              </p>
              <h2 className="font-heading text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                Earlier Work
              </h2>
              <p className="max-w-2xl text-pretty leading-relaxed text-muted-foreground">
                A closer look at the products, the problems they faced, and the
                outcomes the design work drove.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
              {earlierWork.map((project) => (
                <WorkCard key={project.id} project={project} />
              ))}
            </div>
          </div>
        </section>

        {/* Skills */}
        <SkillsSection />

        {/* Experience timeline */}
        <ExperienceTimeline />

        {/* Tech stack */}
        <TechStack />
      </main>
      <SiteFooter />
    </div>
  )
}
