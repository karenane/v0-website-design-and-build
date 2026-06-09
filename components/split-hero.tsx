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
    <section className="grid grid-cols-1 lg:grid-cols-2">
      <div className="order-2 flex flex-col justify-center px-6 py-14 lg:order-1 lg:px-12 lg:py-20 xl:px-16">
        <p className="text-xs font-medium uppercase tracking-[0.22em] text-muted-foreground">
          {eyebrow}
        </p>
        <h1 className="mt-6 text-balance font-heading text-4xl font-bold leading-[1.04] tracking-tight text-foreground sm:text-5xl lg:text-6xl">
          {title}
        </h1>
        <div className="mt-8 max-w-xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
          {body}
        </div>
        {(primaryCta || secondaryCta) && (
          <div className="mt-10 flex flex-wrap items-center gap-5">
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

      <div className="relative order-1 min-h-[44vh] bg-accent/40 lg:order-2 lg:min-h-[70vh] lg:self-center">
        <Image
          src={image || '/placeholder.svg'}
          alt={imageAlt}
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 50vw"
          className="object-cover object-top"
        />
      </div>
    </section>
  )
}
