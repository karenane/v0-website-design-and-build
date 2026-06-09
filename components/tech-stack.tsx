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

      {/* 4-Quadrant Skills Grid Insertion */}
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="my-12 bg-transparent border border-gray-300/60 rounded-3xl overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-2">
            {[
              {
                title: "Product & Strategy",
                tags: ["Product Strategy", "Systems Thinking", "0→1 Product Building", "Go-to-Market", "Roadmapping", "Stakeholder Management"]
              },
              {
                title: "Design",
                tags: ["Product Design", "Design Systems", "Interaction Design", "Prototyping", "User Research", "Information Architecture"]
              },
              {
                title: "Growth & Data",
                tags: ["A/B Experimentation", "Data-Driven Design", "Conversion Optimization", "Retention", "Analytics"]
              },
              {
                title: "Building",
                tags: ["AI Product Development", "Rapid Prototyping", "Frontend Vibe-Coding", "No-Code / Low-Code", "Brand & Visual Design"]
              }
            ].map((category, index) => (
              <div 
                key={index} 
                className={`p-8 space-y-4 border-gray-300/60
                  ${index === 0 ? 'border-b md:border-r' : ''}
                  ${index === 1 ? 'border-b' : ''}
                  ${index === 2 ? 'border-b md:border-b-0 md:border-r' : ''}
                `}
              >
                <h3 className="text-xl font-bold font-heading text-gray-900">
                  {category.title}
                </h3>
                <div className="flex flex-wrap gap-2.5">
                  {category.tags.map((tag, i) => (
                    <span 
                      key={i} 
                      className="px-4 py-1.5 bg-[#FAF8F5]/80 border border-gray-300/50 text-sm text-gray-800 rounded-full font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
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
