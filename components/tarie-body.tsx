'use client'

import React, { useEffect, useState } from 'react'
import { useTheme } from 'next-themes'
import { Moon, Sun } from 'lucide-react'

type Section = { id: string; label: string }

// Default mirrors the <section id>s rendered by TariePageContent. Other case
// studies (e.g. CarFY) pass their own `sections` so they can reuse this shell.
const tarieSections: Section[] = [
  { id: 'overview', label: 'Overview' },
  { id: 'problem', label: 'The Gap' },
  { id: 'systems-problem', label: 'The Systems Problem' },
  { id: 'innovation', label: 'The Innovation' },
  { id: 'the-bet', label: 'The Bet' },
  { id: 'the-product', label: 'The Product' },
  { id: 'mobile-app', label: 'The Mobile App' },
  { id: 'what-was-built', label: 'My Role' },
  { id: 'ongoing-learning', label: 'Ongoing Learning' },
]

export function CaseStudyBody({
  children,
  sections = tarieSections,
}: {
  children: React.ReactNode
  sections?: Section[]
}) {
  const [activeSection, setActiveSection] = useState(sections[0]?.id ?? '')

  // The site header (with its theme toggle) is hidden on case-study pages, so
  // the toggle lives here in the floating nav instead.
  const { theme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])
  const isDark = theme === 'dark'

  useEffect(() => {
    const handleScroll = () => {
      // Probe point a third of the way down the viewport; the last section
      // whose top has crossed it is the active one.
      const probe = window.scrollY + window.innerHeight * 0.35
      let current = sections[0]?.id ?? ''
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
  }, [sections])

  const scrollTo = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault()
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div className="w-full bg-background relative transition-colors duration-300">

      {/* Floating bottom section nav */}
      <div className="fixed bottom-6 left-0 right-0 z-50 flex justify-center px-4 pointer-events-none">
        <nav
          aria-label="Case study sections"
          className="flex items-center gap-1 p-1.5 bg-white/80 dark:bg-[#1F1813]/85 backdrop-blur-xl rounded-full border border-neutral-200/80 dark:border-zinc-800/80 shadow-xl pointer-events-auto max-w-full overflow-x-auto"
          style={{ scrollbarWidth: 'none' }}
        >
          {sections.map((sec) => (
            <a
              key={sec.id}
              href={`#${sec.id}`}
              onClick={(e) => scrollTo(e, sec.id)}
              className={`px-3.5 py-2 text-xs font-semibold rounded-full whitespace-nowrap transition-all duration-200
                ${activeSection === sec.id
                  ? 'bg-[var(--highlight)] text-white shadow-sm scale-105'
                  : 'text-neutral-600 dark:text-zinc-400 hover:text-neutral-950 dark:hover:text-white'
                }`}
            >
              {sec.label}
            </a>
          ))}

          {/* Theme toggle — lives here since the site header is hidden */}
          <span className="mx-1 h-5 w-px shrink-0 bg-neutral-300/70 dark:bg-zinc-700/70" aria-hidden />
          <button
            type="button"
            aria-label="Toggle color theme"
            onClick={() => setTheme(isDark ? 'light' : 'dark')}
            className="flex size-8 shrink-0 items-center justify-center rounded-full text-neutral-600 transition-colors hover:bg-neutral-100 hover:text-neutral-950 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-white"
          >
            {mounted && isDark ? <Sun className="size-4" /> : <Moon className="size-4" />}
          </button>
        </nav>
      </div>

      {/* Content — sections manage their own containers so full-bleed blocks work */}
      <main className="w-full pb-16">
        {children}
      </main>

    </div>
  )
}
