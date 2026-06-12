'use client'

import React, { useEffect, useState } from 'react'

// Must mirror the <section id>s rendered by TariePageContent
const sections = [
  { id: 'overview', label: 'Overview' },
  { id: 'problem', label: 'Problem Statement' },
  { id: 'systems-problem', label: 'The Systems Problem' },
  { id: 'innovation', label: 'The Innovation' },
  { id: 'the-bet', label: 'The Bet' },
  { id: 'the-product', label: 'The Product' },
  { id: 'mobile-app', label: 'The Mobile App' },
  { id: 'what-was-built', label: 'My Role' },
  { id: 'ongoing-learning', label: 'Ongoing Learning' },
]

export function CaseStudyBody({ children }: { children: React.ReactNode }) {
  const [activeSection, setActiveSection] = useState('overview')

  useEffect(() => {
    const handleScroll = () => {
      // Probe point a third of the way down the viewport; the last section
      // whose top has crossed it is the active one.
      const probe = window.scrollY + window.innerHeight * 0.35
      let current = sections[0].id
      for (const section of sections) {
        const el = document.getElementById(section.id)
        if (!el) continue
        const top = el.getBoundingClientRect().top + window.scrollY
        if (top <= probe) current = section.id
      }
      setActiveSection(current)
    }
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollTo = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault()
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div className="w-full bg-[#FAF8F5] dark:bg-[#121212] relative transition-colors duration-300">

      {/* Floating bottom section nav */}
      <div className="fixed bottom-6 left-0 right-0 z-50 flex justify-center px-4 pointer-events-none">
        <nav
          aria-label="Case study sections"
          className="flex items-center gap-1 p-1.5 bg-white/80 dark:bg-black/80 backdrop-blur-xl rounded-full border border-neutral-200/80 dark:border-zinc-800/80 shadow-xl pointer-events-auto max-w-full overflow-x-auto"
          style={{ scrollbarWidth: 'none' }}
        >
          {sections.map((sec) => (
            <a
              key={sec.id}
              href={`#${sec.id}`}
              onClick={(e) => scrollTo(e, sec.id)}
              className={`px-3.5 py-2 text-xs font-semibold rounded-full whitespace-nowrap transition-all duration-200
                ${activeSection === sec.id
                  ? 'bg-purple-600 text-white shadow-sm scale-105'
                  : 'text-neutral-600 dark:text-zinc-400 hover:text-neutral-950 dark:hover:text-white'
                }`}
            >
              {sec.label}
            </a>
          ))}
        </nav>
      </div>

      {/* Content — sections manage their own containers so full-bleed blocks work */}
      <main className="w-full pb-16">
        {children}
      </main>

    </div>
  )
}
