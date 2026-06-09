import React from "react"

export function TarieHero() {
  return (
    <section className="w-full bg-[#FAF8F5] dark:bg-[#121212] text-[#1A1A1A] dark:text-[#F5F5F5] pt-12 pb-6 transition-colors duration-300">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        
        {/* Desktop Split / Mobile Stacked Hero Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column Area: Restoring the Missing Title */}
          <div className="lg:col-span-7 space-y-4">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight text-neutral-900 dark:text-white leading-[1.1]">
              Tarié — Modernizing Governance Systems for Africa
            </h1>
            <p className="text-lg md:text-xl text-neutral-600 dark:text-zinc-400 max-w-2xl font-medium leading-relaxed">
              Through modernizing governance infrastructure, over 200 million people can have direct, modernized channels to influence policies that affect their everyday lives.
            </p>
          </div>

          {/* Right Column: Metadata & Interactive Tags Group */}
          <div className="lg:col-span-5 space-y-6 lg:pl-6 pt-2">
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
