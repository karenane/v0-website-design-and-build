import { ArrowUpRight } from 'lucide-react'
import { founderProjects } from '@/lib/site-data'

export function FounderProjects() {
  return (
    <section className="border-t border-border bg-background">
      <div className="mx-auto max-w-6xl px-6 py-20 md:py-28">
        <div className="mb-14 flex flex-col gap-2">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
            Founder Projects
          </p>
          <h2 className="max-w-2xl font-heading text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            Things I&apos;ve built from zero
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {founderProjects.map((project) => (
            <article
              key={project.name}
              className="group flex flex-col rounded-2xl border border-border bg-card p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg lg:p-9"
            >
              <div className="flex items-start justify-between gap-4">
                <h3 className="font-heading text-2xl font-bold tracking-tight text-foreground">
                  {project.name}
                </h3>
                <ArrowUpRight className="size-5 shrink-0 text-muted-foreground transition-colors group-hover:text-foreground" />
              </div>
              <p className="mt-2 text-pretty text-sm font-medium leading-relaxed text-foreground/90">
                {project.tagline}
              </p>
              <p className="mt-4 text-pretty text-sm leading-relaxed text-muted-foreground">
                {project.description}
              </p>
              <p className="mt-6 font-mono text-xs uppercase tracking-wider text-muted-foreground">
                {project.status}
              </p>
              <div className="mt-auto flex flex-wrap gap-2 pt-6">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-[var(--highlight)]/40 bg-[var(--highlight)]/10 px-2.5 py-1 text-[11px] font-medium text-[var(--highlight)]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
