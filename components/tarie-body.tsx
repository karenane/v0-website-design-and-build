import React from "react"

interface CaseStudyLayoutProps {
  children: React.ReactNode
}

export function CaseStudyBody({ children }: CaseStudyLayoutProps) {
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
        
        {/* Sticky Internal Sub-Navigation Sidebar */}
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

        {/* Main Content Area: Safely injects ALL sections of your page without modifications */}
        <main className="col-span-1 lg:col-span-9 space-y-16">
          {children}
        </main>

      </div>
    </div>
  )
}
