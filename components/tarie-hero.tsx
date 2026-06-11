'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { ArrowLeft } from 'lucide-react'

// Must mirror the section ids rendered by TariePageContent
const sections = [
  { id: 'overview',   label: 'Overview' },
  { id: 'problem',    label: 'Problem Statement' },
  { id: 'systems',    label: 'The Systems Problem' },
  { id: 'innovation', label: 'The Innovation' },
  { id: 'learning',   label: 'Ongoing Learning' },
]

export function TarieHero() {
  const [active, setActive] = useState('overview')

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id)
        })
      },
      // Trigger when a section heading crosses the upper third of the viewport
      { rootMargin: '-15% 0px -70% 0px' },
    )

    sections.forEach(({ id }) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })

    return () => observer.disconnect()
  }, [])

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div className="sticky top-0 z-50 border-b border-[#E5E3DF] dark:border-zinc-800
                    bg-[#FAF8F5]/90 dark:bg-[#121212]/90 backdrop-blur-md
                    transition-colors duration-300">
      <div className="mx-auto flex h-14 max-w-7xl items-center gap-5 px-6 md:px-8
                      overflow-x-auto hide-scrollbar">
        <Link
          href="/work"
          className="flex flex-shrink-0 items-center gap-2 font-mono text-[11px]
                     tracking-[0.18em] uppercase text-[#888] transition-colors
                     hover:text-[#1A1A1A] dark:text-zinc-500 dark:hover:text-white"
        >
          <ArrowLeft className="size-3.5" />
          Back to Work
        </Link>

        <span className="h-4 w-px flex-shrink-0 bg-[#E5E3DF] dark:bg-zinc-800" />

        <nav aria-label="Case study sections" className="flex items-center gap-1">
          {sections.map((section) => (
            <button
              key={section.id}
              type="button"
              onClick={() => scrollToSection(section.id)}
              className={`whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-medium
                          transition-colors ${
                            active === section.id
                              ? 'bg-[#7C3AED]/[0.08] text-[#7C3AED]'
                              : 'text-[#888] hover:text-[#1A1A1A] dark:text-zinc-500 dark:hover:text-white'
                          }`}
            >
              {section.label}
            </button>
          ))}
        </nav>
      </div>
    </div>
  )
}
