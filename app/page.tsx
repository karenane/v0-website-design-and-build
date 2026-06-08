import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { SplitHero } from '@/components/split-hero'
import { LogoBar } from '@/components/logo-bar'
import { FeaturedWork } from '@/components/featured-work'
import { TechStack } from '@/components/tech-stack'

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
          primaryCta={{ label: 'View My Work', href: '/work' }}
          secondaryCta={{
            label: 'Get In Touch',
            href: 'mailto:hello@kareniyakoregha.com',
          }}
        />
        <LogoBar />
        <FeaturedWork />
        <TechStack />
      </main>
      <SiteFooter />
    </div>
  )
}
