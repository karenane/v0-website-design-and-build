import Image from 'next/image'
import { logoStrip } from '@/lib/site-data'

export function LogoBar() {
  return (
    <section className="border-y border-border bg-secondary/40">
      <div className="mx-auto max-w-7xl px-6 py-14 lg:px-10">
        <p className="text-center text-sm text-muted-foreground">
          Some companies I&apos;ve worked with
        </p>
        <div className="mt-8 flex justify-center">
          <Image
            src={logoStrip || '/placeholder.svg'}
            alt="Logos of PunterClash, Kuda, Invygo, Bundle, Binance and Andela"
            width={1600}
            height={260}
            className="h-auto w-full max-w-4xl opacity-80 mix-blend-multiply grayscale transition-all duration-500 hover:opacity-100 hover:grayscale-0 dark:mix-blend-normal dark:opacity-90"
          />
        </div>
      </div>
    </section>
  )
}
