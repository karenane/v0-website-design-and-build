import Image from 'next/image'
import Link from 'next/link'
import type { ReactNode } from 'react'

type SplitHeroProps = {
  eyebrow: string
  title: ReactNode
  body: ReactNode
  image: string
  imageAlt: string
  primaryCta?: { label: string; href: string }
  secondaryCta?: { label: string; href: string }
}

export function SplitHero({
  eyebrow,
  title,
  body,
  image,
  imageAlt,
  primaryCta,
  secondaryCta,
}: SplitHeroProps) {
  return (
    <section className="border-b border-border">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-6 py-20 md:py-28 lg:grid-cols-2 lg:gap-16 lg:px-10">
        <div className="order-2 lg:order-1">
          <p className="hero-rise text-xs font-bold uppercase tracking-[0.22em] text-highlight">
            {eyebrow}
          </p>
          <h1
            className="hero-rise mt-6 text-balance font-heading text-4xl font-bold leading-[1.04] tracking-tight text-foreground sm:text-5xl lg:text-6xl"
            style={{ animationDelay: '0.08s' }}
          >
            {title}
          </h1>
          <div
            className="hero-rise mt-8 max-w-xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg"
            style={{ animationDelay: '0.16s' }}
          >
            {body}
          </div>
          {(primaryCta || secondaryCta) && (
            <div
              className="hero-rise mt-10 flex flex-wrap items-center gap-5"
              style={{ animationDelay: '0.24s' }}
            >
              {primaryCta && (
                <Link
                  href={primaryCta.href}
                  className="rounded-full bg-primary px-7 py-3.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
                >
                  {primaryCta.label}
                </Link>
              )}
              {secondaryCta && (
                <Link
                  href={secondaryCta.href}
                  className="rounded-full border border-foreground/25 px-7 py-3.5 text-sm font-medium text-foreground transition-colors hover:bg-secondary"
                >
                  {secondaryCta.label}
                </Link>
              )}
            </div>
          )}
        </div>

        <div className="hero-fade relative order-1 aspect-[4/5] overflow-hidden rounded-2xl border border-border bg-accent/40 lg:order-2">
          <Image
            src={image || '/placeholder.svg'}
            alt={imageAlt}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover object-top"
          />
        </div>
      </div>
    </section>
  )
}
