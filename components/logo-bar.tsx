import Image from 'next/image'
import { companyLogos } from '@/lib/site-data'

export function LogoBar() {
  return (
    <section className="border-y border-border bg-secondary/40">
      <div className="mx-auto max-w-7xl px-6 py-14 lg:px-10">
        <p className="text-center text-sm text-muted-foreground">
          Some companies I&apos;ve worked with
        </p>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-x-10 gap-y-8 sm:gap-x-14">
          {companyLogos.map((logo) => (
            <div
              key={logo.name}
              className="flex h-8 items-center sm:h-9"
            >
              <Image
                src={logo.src || '/placeholder.svg'}
                alt={logo.name}
                width={160}
                height={40}
                className="h-full w-auto object-contain opacity-70 grayscale transition-all duration-300 hover:opacity-100 hover:grayscale-0 dark:opacity-90 dark:hover:opacity-100"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
