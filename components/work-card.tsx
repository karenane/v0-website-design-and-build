import Image from 'next/image'
import { cn } from '@/lib/utils'
import type { WorkProject } from '@/lib/site-data'

export function WorkCard({ project }: { project: WorkProject }) {
  return (
    <article
      className={cn(
        'group flex flex-col overflow-hidden rounded-2xl border border-border bg-card transition-all duration-300 hover:-translate-y-1 hover:border-highlight/50 hover:shadow-[0_12px_40px_-12px_rgba(178,85,51,0.35)]',
        project.wide && 'lg:col-span-2',
      )}
    >
      <div className="relative aspect-[16/9] w-full overflow-hidden bg-secondary">
        <Image
          src={project.image || '/placeholder.svg'}
          alt={`${project.company} project visual`}
          fill
          sizes="(max-width: 1024px) 100vw, 66vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>

      <div className="flex flex-1 flex-col p-6 lg:p-7">
        <div className="flex items-baseline justify-between gap-3">
          <h3 className="font-heading text-xl font-bold tracking-tight text-foreground">
            {project.company}
          </h3>
          <span className="text-xs text-muted-foreground">{project.year}</span>
        </div>

        <span className="mt-3 inline-flex w-fit rounded-full border border-[var(--highlight)]/40 bg-[var(--highlight)]/10 px-3 py-1 text-[11px] font-medium uppercase tracking-wide text-[var(--highlight)]">
          {project.title}
        </span>

        <p className="mt-4 text-pretty text-sm font-medium leading-relaxed text-foreground">
          {project.oneLiner}
        </p>

        <div className="mt-4 space-y-2 text-sm leading-relaxed">
          <p className="text-muted-foreground">
            <span className="font-medium text-foreground/70">Challenge — </span>
            {project.challenge}
          </p>
          <p className="text-muted-foreground">
            <span className="font-medium text-foreground/70">Solution — </span>
            {project.solution}
          </p>
        </div>

        <div className="mt-6 flex flex-wrap gap-x-8 gap-y-4">
          {project.stats.map((stat) => (
            <div key={stat.label} className="max-w-[150px]">
              <p className="font-heading text-2xl font-bold leading-none text-highlight">
                {stat.value}
              </p>
              <p className="mt-1.5 text-xs leading-snug text-muted-foreground">
                {stat.label}
              </p>
            </div>
          ))}
        </div>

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
      </div>
    </article>
  )
}
