import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { SplitHero } from '@/components/split-hero'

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

        {/* Outside of work */}
        <section className="border-t border-border bg-secondary/40 py-20 lg:py-28">
          <div className="mx-auto max-w-5xl px-6 lg:px-10">
            <p className="text-xs font-medium uppercase tracking-[0.22em] text-muted-foreground">
              Outside of work
            </p>
            <h2 className="mt-4 max-w-2xl text-balance font-heading text-3xl font-bold tracking-tight text-foreground md:text-4xl">
              The things that keep the systems thinker curious.
            </h2>

            <div className="mt-12 grid auto-rows-[180px] grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {/* Roots — wide */}
              <div className="rounded-2xl border border-border bg-card p-7 sm:col-span-2 sm:row-span-2 lg:row-span-2">
                <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
                  Roots
                </p>
                <p className="mt-4 text-pretty font-heading text-2xl font-bold leading-snug tracking-tight text-foreground">
                  From a small town in the Niger Delta — building for the whole
                  continent.
                </p>
                <p className="mt-4 max-w-md text-pretty text-sm leading-relaxed text-muted-foreground">
                  Where I&apos;m from shapes how I see systems: who they leave
                  out, and who they could include if someone bothered to
                  redesign them.
                </p>
              </div>

              <div className="rounded-2xl border border-border bg-card p-7">
                <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
                  Always reading
                </p>
                <p className="mt-3 text-pretty text-sm font-medium leading-relaxed text-foreground">
                  Systems theory, governance, and the messy history of how
                  institutions actually get built.
                </p>
              </div>

              <div className="rounded-2xl border border-border bg-card p-7">
                <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
                  Tinkering
                </p>
                <p className="mt-3 text-pretty text-sm font-medium leading-relaxed text-foreground">
                  Vibe-coding prototypes on weekends — the fastest way to think
                  through an idea is to build it.
                </p>
              </div>

              <div className="rounded-2xl border border-border bg-card p-7 sm:col-span-2 lg:col-span-1">
                <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
                  Changemaking
                </p>
                <p className="mt-3 text-pretty text-sm font-medium leading-relaxed text-foreground">
                  Redesigning a 70-year-old governance architecture. Not a
                  vision statement — the actual work.
                </p>
              </div>

              <div className="flex flex-col justify-between rounded-2xl border border-border bg-foreground p-7 text-background sm:col-span-2">
                <p className="font-mono text-xs uppercase tracking-wider text-background/70">
                  Open to
                </p>
                <p className="text-pretty font-heading text-xl font-bold leading-snug tracking-tight">
                  Product, strategy &amp; design roles — and conversations about
                  building for Africa.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  )
}
