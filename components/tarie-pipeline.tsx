import React from "react"
import Image from "next/image"
import Link from "next/link"

export function TariePipelineFlow() {
  // Ordered sequence representing the product ecosystem flow
  const pipelineScreens = [
    {
      title: "Executive Command Center",
      description: "Immediate high-level situational awareness across all 25 Local Government Areas. Synthesizing streaming live citizen actions into prioritized spatial models.",
      src: "/images/Overview_Governance Intelligence.jpg",
      badge: "01 / OVERVIEW ENGINE"
    },
    {
      title: "Ecosystem Telemetry Feed",
      description: "Raw institutional accountability. Universal streaming logs sorting infrastructure failures, safety anomalies, and resource requests by priority metrics.",
      src: "/images/Citizens Reports.jpg",
      badge: "02 / DISPATCH INFRASTRUCTURE"
    },
    {
      title: "Crisis Resolution Pipeline",
      description: "Direct escalations and operational tracking. Connecting real-time incident updates to assigned governmental departments with automated deadline tracking.",
      src: "/images/Alerts _ Escalations _png.jpg",
      badge: "03 / INCIDENT OPERATIONS"
    },
    {
      title: "Civic Demographics & Trend Analysis",
      description: "Monitoring continuous participatory loops. Dissecting community sentiment and regional response trends to prevent critical resource gaps before they surface.",
      src: "/images/Democraphics & Participation.jpg",
      badge: "04 / SENTIMENT BALANCING"
    },
    {
      title: "Tarié Intelligence Studio",
      description: "AI Analyst terminal workspace. Running system queries against structural public records data to identify hidden infrastructural patterns.",
      src: "/images/Intelligence _ AI Analyst.jpg",
      badge: "05 / GOVERNANCE INTELLIGENCE AI"
    }
  ]

  return (
    <section id="product" className="w-full space-y-32 py-20 bg-[#FAF8F5] dark:bg-[#121212]">
      
      {/* Container header context layout block */}
      <div className="max-w-4xl mb-16">
        <span className="text-xs font-bold uppercase tracking-widest text-purple-600 dark:text-purple-400">
          Product Ecosystem Sequence
        </span>
        <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-neutral-950 dark:text-white mt-2">
          Architecture in Practice: Systematic Interface Flow
        </h2>
      </div>

      {/* Cascading Sticky Stack Structure */}
      <div className="space-y-[40vh]">
        {pipelineScreens.map((screen, index) => (
          <div 
            key={index}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start sticky top-28 bg-[#FAF8F5] dark:bg-[#121212] pt-8 pb-16 border-t border-neutral-200/60 dark:border-zinc-800/50"
          >
            {/* Left Narrative Frame */}
            <div className="lg:col-span-4 space-y-4 pr-4">
              <span className="text-xs font-mono tracking-wider text-purple-600 dark:text-purple-400 block">
                {screen.badge}
              </span>
              <h3 className="text-2xl font-bold text-neutral-950 dark:text-white tracking-tight">
                {screen.title}
              </h3>
              <p className="text-sm md:text-base text-neutral-600 dark:text-zinc-400 leading-relaxed font-normal">
                {screen.description}
              </p>
            </div>

            {/* Right Asset Container Frame — Layers cleanly on scroll */}
            <div className="lg:col-span-8 shadow-2xl rounded-2xl overflow-hidden border border-neutral-200 dark:border-zinc-800 bg-neutral-900 transition-transform duration-300 hover:scale-[1.01]">
              <div className="relative w-full aspect-[16/10]">
                <Image
                  src={screen.src}
                  alt={screen.title}
                  fill
                  className="object-cover object-top"
                />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Footer Navigation Segment */}
      <div className="pt-24 border-t border-neutral-200 dark:border-zinc-800 flex justify-end">
        <Link 
          href="/work/comms" 
          className="group inline-flex flex-col items-end gap-1 text-right"
        >
          <span className="text-xs uppercase font-bold tracking-widest text-neutral-400 dark:text-zinc-500">
            Next Project
          </span>
          <span className="text-2xl font-bold text-neutral-950 dark:text-white group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors">
            Comms Platform →
          </span>
        </Link>
      </div>

    </section>
  )
}
