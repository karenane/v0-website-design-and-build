import { skillGroups } from '@/lib/site-data'

export function SkillsSection() {
  return (
    <section className="border-t border-border bg-background">
      <div className="mx-auto max-w-6xl px-6 py-20 md:py-28">
        <div className="mb-14 flex flex-col gap-2">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
            Capabilities
          </p>
          <h2 className="font-heading text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            What I bring to the table
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2">
          {skillGroups.map((group) => (
            <div key={group.title} className="bg-card p-7 lg:p-8">
              <h3 className="font-heading text-lg font-bold tracking-tight text-foreground">
                {group.title}
              </h3>
              <div className="mt-5 flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-[var(--highlight)]/40 bg-[var(--highlight)]/10 px-3 py-1.5 text-xs font-medium text-[var(--highlight)]"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
