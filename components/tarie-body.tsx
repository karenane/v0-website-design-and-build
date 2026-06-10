"use client";
import React, { useState, useEffect } from "react"
import Link from "next/link"

interface LayoutProps {
  children: React.ReactNode
}

export function CaseStudyBody({ children }: LayoutProps) {
  const [activeSection, setActiveSection] = useState("overview")

  const sections = [
    { id: "overview", label: "Overview" },
    { id: "problem", label: "Problem Statement" },
    { id: "systems", label: "The Systems Problem" },
    { id: "innovation", label: "The Innovation" },
    { id: "product", label: "The Product Flow" },
    { id: "learning", label: "Ongoing Learning" }
  ]

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 300
      for (const section of sections) {
        const el = document.getElementById(section.id)
        if (el && el.offsetTop <= scrollPosition && el.offsetTop + el.offsetHeight > scrollPosition) {
          setActiveSection(section.id)
          break
        }
      }
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <div className="w-full bg-[#FAF8F5] dark:bg-[#121212] relative">
      
      {/* High-Contrast Section Transition Separator Line */}
      <div className="w-full border-t border-purple-600/30 dark:border-purple-900/50" />

      {/* Maximized Content Canvas Container */}
      <div className="w-full max-w-[1440px] mx-auto px-6 md:px-12 pt-12 pb-32">
        <main className="w-full">
          {children}
        </main>
      </div>

      {/* Floating Action Navigation Dock */}
      <div className="fixed bottom-6 left-0 right-0 z-50 flex justify-center px-4 pointer-events-none">
        <nav className="flex items-center gap-1 p-1.5 bg-white/70 dark:bg-black/70 backdrop-blur-xl rounded-full border border-neutral-200/80 dark:border-zinc-800/80 shadow-xl pointer-events-auto max-w-full overflow-x-auto no-scrollbar">
          {sections.map((sec) => (
            <a
              key={sec.id}
              href={`#${sec.id}`}
              className={`px-3.5 py-2 text-xs font-semibold rounded-full whitespace-nowrap transition-all duration-200
                ${activeSection === sec.id
                  ? "bg-purple-600 text-white shadow-sm scale-105"
                  : "text-neutral-600 dark:text-zinc-400 hover:text-neutral-950 dark:hover:text-white"
                }`}
            >
              {sec.label}
            </a>
          ))}
        </nav>
      </div>

    </div>
  )
}
