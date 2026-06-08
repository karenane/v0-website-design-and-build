import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'

const featured = [
  {
    company: 'Bundle',
    title: 'Building the social & web layer for crypto',
    description:
      'Led end-to-end design of the Bundle Web App and P2P fiat payment system — navigating a regulatory crisis to reach 788,555+ users across 106 countries.',
    image:
      'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/bundle-TjtqXysDZyn8qgo4zRtah1II9FoSwB.png',
    tags: ['Web3', 'Crypto', 'Growth'],
  },
  {
    company: 'Kuda',
    title: "Designing the infrastructure of Africa's biggest digital bank",
    description:
      'Redesigned bank statement UX and rebuilt the Open API developer dashboard — driving 4M+ transactions in the first two weeks.',
    image:
      'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Kuda-NngTbUjxuIuywD5k5KjOtZFyn6Lmgy.png',
    tags: ['Fintech', 'B2B', 'B2C'],
  },
]

export function FeaturedWork() {
  return (
    <section className="bg-background py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.22em] text-muted-foreground">
              Selected Work
            </p>
            <h2 className="mt-4 max-w-xl text-balance font-heading text-3xl font-semibold tracking-tight text-foreground md:text-4xl">
              Products built across fintech, crypto, and AI.
            </h2>
          </div>
          <Link
            href="/work"
            className="inline-flex items-center gap-1.5 border-b border-foreground/40 pb-0.5 text-sm font-medium text-foreground transition-colors hover:border-foreground"
          >
            View all work
            <ArrowUpRight className="size-4" />
          </Link>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          {featured.map((item) => (
            <Link
              key={item.company}
              href="/work"
              className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                <Image
                  src={item.image || '/placeholder.svg'}
                  alt={`${item.company} project preview`}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-1 flex-col p-6 lg:p-8">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-semibold text-foreground">
                    {item.company}
                  </span>
                  <ArrowUpRight className="size-4 text-muted-foreground transition-colors group-hover:text-foreground" />
                </div>
                <h3 className="mt-3 text-balance font-heading text-xl font-semibold leading-snug text-foreground">
                  {item.title}
                </h3>
                <p className="mt-3 text-pretty text-sm leading-relaxed text-muted-foreground">
                  {item.description}
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-secondary px-3 py-1 text-xs font-medium text-secondary-foreground"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
