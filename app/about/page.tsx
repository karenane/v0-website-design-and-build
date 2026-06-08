import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { SplitHero } from '@/components/split-hero'
import { LogoBar } from '@/components/logo-bar'

const paragraphs = [
  "I build products at the intersection of technology and public systems — and I've spent the last 7 years doing it across some of the most complex environments you can work in.",
  'My background is in scaling tech products for over 10 million users across West Africa, the Middle East, and North America — across financial institutions, crypto, automotive, e-commerce, and AI. I know what it takes to move fast in markets that don’t forgive slow.',
  "Currently I'm the Founder & CEO of Tarié — Africa's first AI-powered governance intelligence infrastructure. I started it after asking a question nobody in Nigeria had answered yet: what would governance look like if it was actually designed for the people inside it? That question became a two-sided platform — a citizen-facing app and an AI-powered government intelligence dashboard — built from zero, with active institutional traction in Delta State.",
  "Building Tarié is, by definition, changemaking. Nigeria's governance architecture is over 70 years old — inherited, colonial, and never redesigned. Tarié is the first serious attempt to change that at a systems level. That's not a vision statement. That's the actual work.",
  "I'm from a small town in the Niger Delta, building for Africa, currently based in Nigeria. I'm open to product, strategy, and design roles.",
]

export default function AboutPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <SiteHeader />
      <main className="flex-1">
        <SplitHero
          eyebrow="About"
          title={
            <>
              Hi, I&apos;m Karenane —{' '}
              <span className="text-muted-foreground">call me Karen.</span>
            </>
          }
          body={
            <p>
              I build products at the intersection of technology and public
              systems — and I&apos;ve spent the last 7 years doing it across some
              of the most complex environments you can work in.
            </p>
          }
          image="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/SBC-2%202-YLajzT530KXEXYSiwyC5WzXpnmNoch.jpg"
          imageAlt="Portrait of Karen Iyakoregha"
          primaryCta={{ label: 'See My Work', href: '/work' }}
          secondaryCta={{
            label: 'Get In Touch',
            href: 'mailto:hello@kareniyakoregha.com',
          }}
        />

        <section className="bg-background py-20 lg:py-28">
          <div className="mx-auto max-w-3xl px-6 lg:px-10">
            <p className="text-xs font-medium uppercase tracking-[0.22em] text-muted-foreground">
              The full story
            </p>
            <div className="mt-8 space-y-6">
              {paragraphs.map((p, i) => (
                <p
                  key={i}
                  className="text-pretty text-lg leading-relaxed text-foreground/90"
                >
                  {p}
                </p>
              ))}
            </div>

            <div className="mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-3">
              {[
                { value: '10M+', label: 'users reached across 3 regions' },
                { value: '7 yrs', label: 'scaling products in hard markets' },
                { value: 'Tarié', label: 'founder & CEO, governance AI' },
              ].map((stat) => (
                <div key={stat.label} className="bg-card p-6">
                  <p className="font-heading text-2xl font-bold text-foreground">
                    {stat.value}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <LogoBar />
      </main>
      <SiteFooter />
    </div>
  )
}
