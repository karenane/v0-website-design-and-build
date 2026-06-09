import React from "react"
import Link from "next/link"
import Image from "next/image"

export function TarieHero() {
  return (
    <section className="w-full bg-[#FAF8F5] dark:bg-[#121212] pt-6 pb-12 transition-colors duration-300">
      <div className="w-full max-w-[1440px] mx-auto px-6 md:px-12">
        
        {/* Back Link positioned cleanly above the asset */}
        <div className="mb-4">
          <Link 
            href="/work" 
            className="inline-flex items-center text-xs font-semibold text-neutral-500 hover:text-neutral-950 dark:hover:text-white uppercase tracking-widest transition-colors"
          >
            ← Back to work
          </Link>
        </div>

        {/* 1. Dramatic Full-Bleed Primary Image Context */}
        <div className="w-full relative aspect-[21/9] rounded-2xl overflow-hidden bg-neutral-100 dark:bg-zinc-900 border border-neutral-200/40 dark:border-zinc-800/80 shadow-sm mb-12">
          <Image 
            src="/images/Overview_Governance Intelligence.jpg" 
            alt="Tarié Governance Architecture Infrastructure"
            fill
            priority
            className="object-cover object-top"
          />
        </div>

        {/* 2. Asymmetric Content Grid (Headline Left, Tags Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-start pt-4">
          
          {/* Title & Narrative Lead */}
          <div className="lg:col-span-7 space-y-6">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-neutral-950 dark:text-white leading-[1.1]">
              Tarié — Modernizing Governance Systems for Africa
            </h1>
            <div className="space-y-1 text-sm text-neutral-500 dark:text-zinc-400 font-medium">
              <p className="text-base text-neutral-700 dark:text-zinc-300 font-normal">
                Founder • End-to-End Product Designer • Systems Thinker • Design Engineer
              </p>
              <p>2023 – Present</p>
            </div>
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-emerald-50/60 border border-emerald-200 dark:bg-emerald-950/20 dark:border-emerald-900/50 rounded-full">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
              <span className="text-xs font-medium text-emerald-800 dark:text-emerald-400">
                Pilot Active — Delta State, Nigeria
              </span>
            </div>
          </div>

          {/* Tags grouped layout across the row break */}
          <div className="lg:col-span-5 lg:pt-2">
            <span className="block text-xs font-bold uppercase tracking-widest text-neutral-400 dark:text-zinc-500 mb-4">
              Core Competencies
            </span>
            <div className="flex flex-wrap gap-2">
              {[
                "AI for GovTech", "Systems Design", "Product Management", 
                "Civic Tech", "Design Engineering", "Systems Thinking", "Product Marketing"
              ].map((tag, i) => (
                <span 
                  key={i} 
                  className="px-3 py-1.5 border border-purple-300/80 dark:border-purple-900/60 text-purple-800 dark:text-purple-400 text-xs font-medium rounded-full bg-purple-50/30 dark:bg-transparent"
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
