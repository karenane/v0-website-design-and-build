import React from "react"

export function TarieHero() {
  return (
    <section className="w-full bg-[#FAF8F5] dark:bg-[#121212] text-[#1A1A1A] dark:text-[#F5F5F5] pt-6 pb-12 transition-colors duration-300">
      <div className="space-y-12">
        {/* Full-Bleed Showcase Image Container */}
        <div className="w-full rounded-3xl overflow-hidden border border-gray-200/80 dark:border-zinc-800/80 shadow-sm">
          <img 
            src="/placeholder-tarie-dashboard.png" 
            alt="Tarié Modern Governance Systems Dashboard Interface" 
            className="w-full h-auto object-cover"
          />
        </div>

        {/* Desktop Split / Mobile Stacked Meta Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-4">
          {/* Left Column Area: This will leave space for your main page heading */}
          <div className="lg:col-span-7" />

          {/* Right Column: Metadata & Interactive Tags Group */}
          <div className="lg:col-span-5 space-y-8 lg:pl-6">
            {/* Meta Grid */}
            <div className="grid grid-cols-2 gap-y-4 gap-x-6 text-sm border-b border-gray-200 dark:border-zinc-800 pb-6">
              <div>
                <span className="block text-xs font-semibold tracking-wider uppercase text-neutral-400 dark:text-zinc-500 mb-1">Role</span>
                <span className="font-medium">Founder & Designer</span>
              </div>
              <div>
                <span className="block text-xs font-semibold tracking-wider uppercase text-neutral-400 dark:text-zinc-500 mb-1">Timeline</span>
                <span className="font-medium">2023 – Present</span>
              </div>
              <div className="col-span-2">
                <span className="block text-xs font-semibold tracking-wider uppercase text-neutral-400 dark:text-zinc-500 mb-1">Status</span>
                <div className="flex items-center gap-2 mt-1">
                  <span className="w-2 h-2 rounded-full bg-emerald-500" />
                  <span className="font-medium text-emerald-600 dark:text-emerald-400 text-sm">Pilot Active — Delta State, Nigeria</span>
                </div>
              </div>
            </div>

            {/* Sub-Page Navigation Tags Cloud */}
            <div className="flex flex-wrap gap-2">
              {["AI for GovTech", "Systems Design", "Product Management", "Civic Tech", "Design Engineering", "Systems Thinking"].map((tag, i) => (
                <span 
                  key={i} 
                  className="px-3.5 py-1.5 bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 text-xs font-medium rounded-full shadow-sm"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
