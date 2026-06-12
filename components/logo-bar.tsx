import Image from 'next/image'
import { companyLogos } from '@/lib/site-data'

export function LogoBar() {
  return (
    <div className="flex flex-col items-center gap-5 lg:flex-row lg:gap-8">
      <p className="text-sm text-muted-foreground">
        Trusted by International design teams at
      </p>
      <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-4 sm:gap-x-8">
        {companyLogos.map((logo) => (
          <div
            key={logo.name}
            className="flex h-10 w-28 items-center justify-center"
          >
            <Image
              src={logo.src || '/placeholder.svg'}
              alt={logo.name}
              width={160}
              height={48}
              className={`max-h-full max-w-full object-contain ${
                logo.name === 'Kuda' ? 'dark:brightness-[1.9]' : ''
              } ${logo.name === 'Binance' ? 'scale-[1.45]' : ''}`}
            />
          </div>
        ))}
      </div>
    </div>
  )
}
