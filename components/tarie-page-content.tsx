import React from "react"

export function TariePageContent() {
  return (
    <div className="w-full space-y-24 text-neutral-800 dark:text-zinc-300">
      
      {/* SECTION 1: OVERVIEW */}
      <section id="overview" className="scroll-mt-32 max-w-4xl space-y-6">
        <span className="text-xs font-bold uppercase tracking-widest text-purple-600 dark:text-purple-400">
          01 / Project Overview
        </span>
        <h2 className="text-3xl font-bold tracking-tight text-neutral-950 dark:text-white">
          The Mandate for Governance Intelligence
        </h2>
        <p className="text-base md:text-lg leading-relaxed font-normal text-neutral-700 dark:text-zinc-300">
          Tarié was conceived to address a fundamental friction in regional administration: the profound disconnect between citizen realities and executive situational awareness. By positioning itself as an Africa-first governance intelligence platform, Tarié introduces both an actionable, consumer-grade participatory framework for citizens and a robust telemetry dashboard for government decision-makers.
        </p>

        {/* METRICS GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6">
          <div className="p-6 bg-white dark:bg-zinc-900/50 rounded-xl border border-neutral-200/60 dark:border-zinc-800/80">
            <span className="block text-3xl font-bold text-purple-600 dark:text-purple-400">25</span>
            <span className="text-xs font-semibold uppercase tracking-wider text-neutral-500">Local Gov Areas Tracked</span>
          </div>
          <div className="p-6 bg-white dark:bg-zinc-900/50 rounded-xl border border-neutral-200/60 dark:border-zinc-800/80">
            <span className="block text-3xl font-bold text-purple-600 dark:text-purple-400">Real-Time</span>
            <span className="text-xs font-semibold uppercase tracking-wider text-neutral-500">Incident Escalation</span>
          </div>
          <div className="p-6 bg-white dark:bg-zinc-900/50 rounded-xl border border-neutral-200/60 dark:border-zinc-800/80">
            <span className="block text-3xl font-bold text-purple-600 dark:text-purple-400">AI-Powered</span>
            <span className="text-xs font-semibold uppercase tracking-wider text-neutral-500">Sentiment & Trend Models</span>
          </div>
        </div>
      </section>

      {/* SECTION 2: PROBLEM STATEMENT */}
      <section id="problem" className="scroll-mt-32 max-w-4xl space-y-6">
        <span className="text-xs font-bold uppercase tracking-widest text-purple-600 dark:text-purple-400">
          02 / Problem Statement
        </span>
        <h2 className="text-3xl font-bold tracking-tight text-neutral-950 dark:text-white">
          The Asymmetry of Actionable Data
        </h2>
        <p className="text-base leading-relaxed">
          Traditional public channels are slow, heavily siloed, and often fail to surface systemic local issues until they reach a breaking point. For state executives and public planning departments, managing an expansive infrastructure grid without clean, geolocated, and unsiloed civic telemetry turns governance into a reactive game of crisis response rather than proactive resource design.
        </p>
      </section>

      {/* SECTION 3: THE SYSTEMS PROBLEM */}
      <section id="systems" className="scroll-mt-32 max-w-4xl space-y-6">
        <span className="text-xs font-bold uppercase tracking-widest text-purple-600 dark:text-purple-400">
          03 / The Systems Problem
        </span>
        <h2 className="text-3xl font-bold tracking-tight text-neutral-950 dark:text-white">
          Nigeria's Over-70-Year-Old Inheritance
        </h2>
        <p className="text-base leading-relaxed">
          The core structural challenge is systemic. Much of our current administrative architecture remains tied to manual processes, paperwork routing, and legacy systems inherited decades ago. It was never intentionally designed for rapid, distributed civic feedback loops or instant data aggregation. To fix the feedback loop, we have to fundamentally modernize the core public data layer itself.
        </p>
      </section>

      {/* SECTION 4: THE INNOVATION */}
      <section id="innovation" className="scroll-mt-32 max-w-4xl space-y-6">
        <span className="text-xs font-bold uppercase tracking-widest text-purple-600 dark:text-purple-400">
          04 / The Innovation
        </span>
        <h2 className="text-3xl font-bold tracking-tight text-neutral-950 dark:text-white">
          The Pilot Context: Delta State & The Niger Delta Story
        </h2>
        <p className="text-base leading-relaxed">
          Deploying a platform of this scale required an environment rich in infrastructure variables. By focusing the active pilot program across communities in Delta State, the system is actively testing how diverse infrastructure queries—ranging from water resources and environmental points to local logistics access—can be cataloged instantly. Processing citizen data against an intentional, automated taxonomy translates raw feedback directly into a structured signal for state management.
        </p>
      </section>

      {/* SECTION 5: LEARNING */}
      <section id="learning" className="scroll-mt-32 max-w-4xl space-y-6">
        <span className="text-xs font-bold uppercase tracking-widest text-purple-600 dark:text-purple-400">
          05 / Ongoing Learning
        </span>
        <h2 className="text-3xl font-bold tracking-tight text-neutral-950 dark:text-white">
          Iterative Implementation Insights
        </h2>
        <p className="text-base leading-relaxed">
          Building participatory tools taught us that transparency must operate as a two-way loop. Citizens engage consistently when they know their reports are systematically moving through a verifiable pipeline. Simultaneously, state agents require an interface that minimizes cognitive overload, turning hundreds of disparate records into a single, cohesive, spatial trend model.
        </p>
      </section>

    </div>
  )
}