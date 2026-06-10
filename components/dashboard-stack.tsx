\"use client\"

import React from \"react\"
import Image from \"next/image\"
import Link from \"next/link\"

const screens = [
  {
    src: \"/images/Overview_Governance Intelligence.png\",
    badge: \"01 — EXECUTIVE OVERVIEW\",
    caption: \"Good morning, Commissioner.\",
    sub: \"Civic signal across all 25 LGAs synthesised in real time. Zone status, active reports, and pending responses — at a glance.\"
  },
  {
    src: \"/images/Overview_Governance Intelligence_darkmode.jpg\",
    badge: \"02 — DARK MODE\",
    caption: \"Built for late-night governance sessions.\",
    sub: \"Full dark mode across every screen — designed for field use and low-light operations rooms.\"
  },
  {
    src: \"/images/Citizens Reports.png\",
    badge: \"03 — CITIZEN REPORTS\",
    caption: \"Every report. Every ward.\",
    sub: \"60 live citizen submissions filtered by LGA, category, and AI priority score. The full network feed, unfiltered.\"
  },
  {
    src: \"/images/Alerts _ Escalations _png.png\",
    badge: \"04 — ALERTS & ESCALATIONS\",
    caption: \"8 active. 2 critical.\",
    sub: \"High-priority incidents routed to the right department — with severity scores, citizen count, and days unresolved.\"
  },
  {
    src: \"/images/Intelligence _ AI Analyst.png\",
    badge: \"05 — TARIÉ INTELLIGENCE\",
    caption: \"Ask anything about Delta State.\",
    sub: \"An AI governance analyst that synthesises the entire citizen network. Query infrastructure gaps, flag red zones, surface hidden patterns.\"
  },
  {
    src: \"/images/Democraphics & Participation.png\",
    badge: \"06 — DEMOGRAPHICS & PARTICIPATION\",
    caption: \"73.4% civic engagement in 30 days.\",
    sub: \"Participation trends mapped by age, gender, and LGA. Top-performing local governments ranked by response rate.\"
  },
  {
    src: \"/images/Project Accountability.png\",
    badge: \"07 — PROJECTS & ACCOUNTABILITY\",
    caption: \"Official status vs. citizen reality.\",
    sub: \"Cross-referencing government project records against what citizens report on the ground. Discrepancies flagged automatically.\"
  }
]

export function DashboardStack() {
  return (
    <div className=\"w-full\">

      {/* Section header */}
      <div className=\"max-w-[1440px] mx-auto px-6 md:px-12 pt-20 pb-16\">
        <span className=\"text-xs font-bold uppercase tracking-widest text-purple-600 dark:text-purple-400\">
          The Product
        </span>
        <h2 className=\"text-3xl md:text-4xl font-bold tracking-tight text-neutral-950 dark:text-white mt-2 max-w-2xl\">
          Governance Intelligence Dashboard
        </h2>
        <p className=\"mt-4 text-base text-neutral-600 dark:text-zinc-400 max-w-2xl leading-relaxed\">
          A role-specific intelligence layer for federal, state, and local government — delivering AI-synthesised civic signal from Delta State's citizen network.
        </p>
      </div>

      {/*
        CASCADING FULL-BLEED STACK ANIMATION
        ─────────────────────────────────────
        Each screen lives in a 220vh scroll container.
        The card inside is sticky top-0 + h-screen, so it pins to
        the viewport while the next container scrolls into view.
        Because z-index increments per card, each new card slides up
        and covers the previous one — exactly like the Raenest reference.
        No libraries. Pure CSS sticky + z-index stacking.
      */}
      <div className=\"relative\">
        {screens.map((screen, index) => (
          <div
            key={index}
            style={{ height: \"220vh\" }}
            className=\"relative\"
          >
            <div
              className=\"sticky top-0 h-screen w-full overflow-hidden\"
              style={{ zIndex: 10 + index }}
            >
              <div className=\"relative w-full h-full\">
                <Image
                  src={screen.src}
                  alt={screen.caption}
                  fill
                  className=\"object-cover object-top\"
                  sizes=\"100vw\"
                  priority={index === 0}
                />

                {/* Bottom gradient scrim */}
                <div className=\"absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-transparent pointer-events-none\" />

                {/* Badge — top left */}
                <div className=\"absolute top-8 left-8 md:top-10 md:left-12\">
                  <span className=\"text-xs font-mono tracking-widest text-white/55 uppercase\">
                    {screen.badge}
                  </span>
                </div>

                {/* Counter — top right */}
                <div className=\"absolute top-8 right-8 md:top-10 md:right-12\">
                  <span className=\"text-xs font-mono text-white/35\">
                    {String(index + 1).padStart(2, \"0\")} / {String(screens.length).padStart(2, \"0\")}
                  </span>
                </div>

                {/* Caption — bottom left */}
                <div className=\"absolute bottom-10 left-8 md:bottom-14 md:left-12 max-w-lg\">
                  <p className=\"text-2xl md:text-3xl font-bold text-white leading-tight mb-2\">
                    {screen.caption}
                  </p>
                  <p className=\"text-sm md:text-base text-white/65 leading-relaxed\">
                    {screen.sub}
                  </p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Breathing room after stack */}
      <div className=\"h-24 bg-[#FAF8F5] dark:bg-[#121212]\" />

    </div>
  )
}