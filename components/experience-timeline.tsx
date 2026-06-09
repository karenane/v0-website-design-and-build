import Image from 'next/image'
import { experience } from '@/lib/site-data'

export function ExperienceTimeline() {
  return (
    <section className="border-t border-border bg-background">
      <div className="mx-auto max-w-6xl px-6 py-20 md:py-28">
        <div className="mb-14 flex flex-col gap-2">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
            Experience
          </p>
          <h2 className="font-heading text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            Seven years across hard markets
          </h2>
        </div>

        <ol className="relative border-l border-border">
          {experience.map((item) => (
            <li key={item.company} className="relative pb-12 pl-8 last:pb-0 sm:pl-12">
              <span className="absolute -left-[6.5px] top-1.5 size-3 rounded-full border-2 border-background bg-foreground" />
              <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                <div className="flex items-center gap-3">
                  {item.logo ? (
                    <span className="flex h-7 items-center">
                      <Image
                        src={item.logo || '/placeholder.svg'}
                        alt={item.company}
                        width={120}
                        height={28}
                        className="h-6 w-auto object-contain dark:opacity-90"
                      />
                    </span>
                  ) : (
                    <span className="font-heading text-lg font-bold tracking-tight text-foreground">
                      {item.company}
                    </span>
                  )}
                </div>
                <span className="shrink-0 font-mono text-xs uppercase tracking-wider text-muted-foreground">
                  {item.period}
                </span>
              </div>

              <p className="mt-3 text-sm font-medium text-foreground">
                {item.role}
              </p>
              <p className="mt-2 max-w-2xl text-pretty text-sm leading-relaxed text-muted-foreground">
                {item.summary}
              </p>
              <ul className="mt-4 flex flex-col gap-1.5">
                {item.highlights.map((h) => (
                  <li
                    key={h}
                    className="flex gap-2.5 text-sm leading-relaxed text-muted-foreground"
                  >
                    <span aria-hidden className="mt-2 size-1 shrink-0 rounded-full bg-foreground/40" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
