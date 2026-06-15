import { ArrowUpRight } from 'lucide-react'

function Em({ children }: { children: React.ReactNode }) {
  return <strong className="font-semibold text-foreground">{children}</strong>
}

export function DesignPhilosophy() {
  return (
    <section className="border-t border-border bg-background py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6 lg:px-10">
        <div className="grid gap-x-16 gap-y-10 lg:grid-cols-12">
          {/* Eyebrow + headline — sticky alongside the prose on desktop */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 lg:self-start">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-highlight">
              My Design Philosophy
            </p>
            <h2 className="mt-5 text-balance font-heading text-3xl font-bold leading-[1.12] tracking-tight text-foreground md:text-4xl">
              Seven years of finding what&apos;s broken before anyone admits it
              is.
            </h2>
          </div>

          {/* Prose + CTA */}
          <div className="lg:col-span-7">
            <div className="max-w-2xl space-y-5">
              <p className="text-lg leading-relaxed text-foreground">
                {
                  "I didn't start as a designer. I started as someone who was deeply curious about how things worked, why they were built the way they were, and what it would look like if they actually worked for the people using them. I've always been the person in the room who spots the pattern before it's been named, and cares enough to follow it somewhere."
                }
              </p>
              <p className="leading-relaxed text-muted-foreground">
                {
                  "Over seven years, I've worked across fintech, crypto, automotive, e-commerce, and AI, not because I chased industries, but because the same problem kept appearing in different clothes: products that were built for the business, not the person using them. At "
                }
                <Em>Kuda</Em>
                {
                  ', it was a trust gap hiding inside a bank statement. At '
                }
                <Em>Invygo</Em>
                {
                  ', it was a pricing architecture quietly killing conversions in a new market. At '
                }
                <Em>Bundle</Em>
                {
                  ', it was an entire user base of 541,000 people cut off overnight by regulation and a product that needed to survive it. Each of those problems required more than good screens. They required understanding why the system was shaped the way it was and what it would take to reshape it.'
                }
              </p>
              <p className="leading-relaxed text-muted-foreground">
                {
                  "The habit of reading a product like a structural argument, and asking: what's the assumption embedded here, and is it actually true? "
                }
                <Em>Tarié</Em>
                {
                  ', Africa’s First Governance intelligence OS, is where that thinking found its largest surface.'
                }
              </p>
              <p className="leading-relaxed text-muted-foreground">
                {
                  "Designing governance infrastructure, the actual systems that modernizes how citizens and governments interact, is a different scale of problem than improving a booking flow. But the method is the same: find the structural failure, understand who it's costing and how, then build something that works for the person on the other end of it."
                }
              </p>
              <p className="leading-relaxed text-muted-foreground">
                {
                  'The work on this site is recent, intentional, and selected. If you want to go deeper into the broader body of work (earlier case studies, interaction details, process documentation), the old portfolio is here.'
                }
              </p>
            </div>

            <a
              href="https://readymag.website/u3964920216/personalwebsite/"
              target="_blank"
              rel="noreferrer"
              className="group mt-8 inline-flex items-center gap-2 text-sm font-semibold text-highlight underline-offset-4 hover:underline"
            >
              View earlier work
              <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
