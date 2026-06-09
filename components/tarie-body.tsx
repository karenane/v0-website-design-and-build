import React from "react"

export function CaseStudyBody() {
  const sections = [
    { id: "overview", label: "Overview" },
    { id: "problem", label: "Problem Statement" },
    { id: "systems", label: "The Systems Problem" },
    { id: "innovation", label: "The Innovation" },
    { id: "bet", label: "The Bet" },
    { id: "product", label: "The Product" },
    { id: "mobile", label: "The Mobile App" },
    { id: "built", label: "What Was Built" },
    { id: "learning", label: "Ongoing Learning" }
  ];

  return (
    <div className="w-full bg-[#FAF8F5] dark:bg-[#121212] text-[#1A1A1A] dark:text-[#F5F5F5] px-6 md:px-12 transition-colors duration-300">
      <div className="mx-auto max-w-7xl grid grid-cols-1 lg:grid-cols-12 gap-12 pt-8 pb-24">
        
        {/* Sticky Internal Sub-Navigation Sidebar (Image 4 Alignment) */}
        <nav className="hidden lg:block lg:col-span-3 position-sticky top-24 h-fit space-y-1 border-l border-gray-200 dark:border-zinc-800 pl-4">
          {sections.map((section, idx) => (
            <a
              key={section.id}
              href={`#${section.id}`}
              className={`block py-2 text-sm font-medium transition-all duration-200 hover:text-black dark:hover:text-white
                ${idx === 0 
                  ? "text-black dark:text-white font-semibold border-l-2 border-black dark:border-white -ml-[18px] pl-[16px]" 
                  : "text-neutral-400 dark:text-zinc-500"
                }`}
            >
              {section.label}
            </a>
          ))}
        </nav>

        {/* Main Case Study Content Area */}
        <main className="col-span-1 lg:col-span-9 space-y-16">
          <section id="overview" className="space-y-6">
            <span className="text-xs font-bold uppercase tracking-widest text-neutral-400 dark:text-zinc-500 font-mono">
              01 / Overview
            </span>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight font-heading">
              The scale of the opportunity.
            </h2>
            
            {/* Stat Box Metrics (Cleaned from Image 5 Grid Bloat) */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 bg-white dark:bg-zinc-900/50 border border-gray-200 dark:border-zinc-800/80 rounded-2xl p-8 shadow-sm">
              {[
                { value: "240M+", label: "Nigeria's Population" },
                { value: "774", label: "Local Government Areas" },
                { value: "35%", label: "Population Under 35" },
                { value: "8,809", label: "Wards Tracked" }
              ].map((stat, i) => (
                <div key={i} className="space-y-1">
                  <div className="text-3xl md:text-4xl font-extrabold tracking-tight font-heading text-neutral-900 dark:text-white">
                    {stat.value}
                  </div>
                  <div className="text-xs text-neutral-500 dark:text-zinc-400 font-medium">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </section>

        </div>
      </div>
    </div>
  )
}
