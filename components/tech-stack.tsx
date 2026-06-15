import { techStack } from '@/lib/site-data'

function Pill({ name, domain }: { name: string; domain: string }) {
  const logo = `https://www.google.com/s2/favicons?domain=${domain}&sz=64`
  return (
    <div
      aria-label={name}
      className="flex shrink-0 items-center gap-2.5 rounded-full border border-border bg-card px-4 py-2.5 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-foreground/30 hover:[...]"
    >
      <img
        src={logo || '/placeholder.svg'}
        alt=""
        width={20}
        height={20}
        className="size-5 shrink-0 rounded-[4px] object-contain"
        loading="lazy"
      />
      <span className="whitespace-nowrap text-sm font-medium text-foreground">
        {name}
      </span>
    </div>
  )
}

export function TechStack() {
  const half = Math.ceil(techStack.length / 2)
  const rowOne = techStack.slice(0, half)
  const rowTwo = techStack.slice(half)

  return (
    <section className="overflow-hidden bg-background py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <h2 className="max-w-2xl text-balance font-heading text-3xl font-semibold tracking-tight text-foreground md:text-4xl">
          Tech stacks for a rapidly evolving world.
        </h2>
        <p className="mt-4 max-w-xl text-pretty leading-relaxed text-muted-foreground">
          From product vision to production — the tools and disciplines I bring
          to every engagement.
        </p>
      </div>

      {/* Capability index — clean list, one discipline per row */}
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="mt-14 grid grid-cols-1 gap-x-10 gap-y-12 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
          {[
            {
              title: 'Product & Strategy',
              skills: [
                'Product Strategy',
                'Systems Thinking',
                '0→1 Product Building',
                'Go-to-Market',
                'Roadmapping',
                'Stakeholder Management',
              ],
            },
            {
              title: 'Design',
              skills: [
                'Product Design',
                'Design Systems',
                'Interaction Design',
                'Prototyping',
                'User Research',
                'Information Architecture',
              ],
            },
            {
              title: 'Growth & Data',
              skills: [
                'A/B Experimentation',
                'Data-Driven Design',
                'Conversion Optimization',
                'Retention',
                'Analytics',
              ],
            },
            {
              title: 'Building',
              skills: [
                'AI Product Development',
                'Rapid Prototyping',
                'Frontend Vibe-Coding',
                'No-Code / Low-Code',
                'Brand & Visual Design',
              ],
            },
          ].map((category) => (
            <div key={category.title}>
              <h3 className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-highlight">
                {category.title}
              </h3>
              <ul className="mt-5 border-t border-border">
                {category.skills.map((skill) => (
                  <li
                    key={skill}
                    className="border-b border-border py-2.5 text-[15px] leading-snug text-foreground"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="marquee-pause mt-12 flex flex-col gap-4">
        <div className="flex w-max gap-4 pl-4 animate-marquee">
          {[...rowOne, ...rowOne].map((t, i) => (
            <Pill key={`r1-${t.name}-${i}`} {...t} />
          ))}
        </div>
        <div className="flex w-max gap-4 pl-4 animate-marquee-reverse">
          {[...rowTwo, ...rowTwo].map((t, i) => (
            <Pill key={`r2-${t.name}-${i}`} {...t} />
          ))}
        </div>
      </div>
    </section>
  )
}
