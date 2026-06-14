'use client'

import { useState, useEffect } from 'react'
import { ChevronDown } from 'lucide-react'

interface TarieNavigationProps {
  activeSection: string
}

export function TarieNavigation({ activeSection }: TarieNavigationProps) {
  const sections = [
    { id: 'overview', label: 'Overview' },
    { id: 'problem', label: 'Problem Statement' },
    { id: 'systems-problem', label: 'The Systems Problem' },
    { id: 'innovation', label: 'The Innovation' },
    { id: 'the-bet', label: 'The Bet' },
    { id: 'the-product', label: 'The Product' },
    { id: 'mobile-app', label: 'The Mobile App' },
    { id: 'what-was-built', label: 'What Was Built' },
    { id: 'ongoing-learning', label: 'Ongoing Learning' },
  ]

  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768)
    checkMobile()
    window.addEventListener('resize', checkMobile)
    return () => window.removeEventListener('resize', checkMobile)
  }, [])

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  if (isMobile) {
    return (
      <nav className="sticky top-16 z-40 border-b border-gray-300 bg-[#FAFAF9] md:hidden">
        <div className="flex overflow-x-auto px-6 py-4 hide-scrollbar">
          {sections.map((section) => (
            <button
              key={section.id}
              onClick={() => scrollToSection(section.id)}
              className={`whitespace-nowrap px-3 py-2 text-sm font-medium transition-colors ${
                activeSection === section.id
                  ? 'border-b-2 border-[var(--highlight)] text-[var(--highlight)]'
                  : 'text-gray-600 hover:text-[#1A1A1A]'
              }`}
            >
              {section.label}
            </button>
          ))}
        </div>
      </nav>
    )
  }

  return (
    <nav className="sticky left-0 top-20 z-40 hidden w-48 border-r border-gray-300 bg-[#FAFAF9] px-6 py-8 md:block md:min-h-screen">
      {sections.map((section) => (
        <button
          key={section.id}
          onClick={() => scrollToSection(section.id)}
          className={`block w-full text-left py-2 text-sm font-medium transition-colors ${
            activeSection === section.id
              ? 'border-l-2 border-[var(--highlight)] pl-3 text-[var(--highlight)]'
              : 'pl-5 text-gray-600 hover:text-[#1A1A1A]'
          }`}
        >
          {section.label}
        </button>
      ))}
    </nav>
  )
}
