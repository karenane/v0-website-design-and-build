"use client";

import React, { useState } from 'react';
import Link from 'next/link';

function TarieComponent() {
  const [activeTab, setActiveTab] = useState('overview');

  // Helper for floating nav smooth scroll
  const scrollToSection = (id: string) => {
    setActiveTab(id);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="relative min-h-screen bg-[#FDFBF7] text-[#0A0A0A] font-sans antialiased pb-32 overflow-x-hidden">
      
      {/* 1. GLOBAL NAVIGATION & HEADER */}
      <header className="pt-8 pb-16 px-6 md:px-[100px] max-w-[1440px] mx-auto w-full">
        <Link 
          href="/work" 
          className="inline-flex items-center text-xs font-medium uppercase tracking-wider text-[#666666] hover:text-black transition-colors duration-200 mb-12"
        >
          ← Back to Work
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-7 space-y-6">
            <h1 className="text-5xl lg:text-6xl font-bold tracking-tight leading-[1.1] text-black">
              Tarié — Modernizing Governance Systems for Africa
            </h1>
            
            <div className="space-y-2 text-[#444444] text-base font-medium">
              <p>Founder • End-to-End Product Designer • Systems Thinker • Design Engineer</p>
              <p className="text-sm text-[#888888]">2023 — Present</p>
            </div>

            <div className="inline-flex items-center gap-2 bg-[#E6F4EA] text-[#137333] px-3 py-1.5 rounded-full text-xs font-semibold tracking-wide border border-[#CEEAD6]">
              <span className="w-2 h-2 rounded-full bg-[#1EA64B] animate-pulse"></span>
              Pilot Active — Delta State, Nigeria
            </div>
          </div>

          <div className="lg:col-span-5 space-y-4 lg:pl-8">
            <h2 className="text-xs font-bold uppercase tracking-widest text-[#888888]">
              Core Competencies
            </h2>
            <div className="flex flex-wrap gap-2">
              {[
                "AI for GovTech", "Systems Design", "Product Management", 
                "Civic Tech", "Design Engineering", "Systems Thinking", "Product Marketing"
              ].map((skill, index) => (
                <span 
                  key={index} 
                  className="px-4 py-2 border border-[#E0DCD5] rounded-full text-sm font-medium bg-white text-[#444444] shadow-sm hover:border-black transition-colors duration-200"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </header>

      {/* 2. HERO DISPLAY (FULL BLEED) */}
      <section className="w-screen relative left-1/2 right-1/2 -translate-x-1/2 m-0 p-0">
        <img 
          src="/images/Overview_Governance Intelligence.jpg" 
          alt="Tarié Governance Intelligence Executive Overview Dashboard" 
          className="w-full h-auto object-cover object-top max-h-[85vh] shadow-sm"
        />
      </section>

      {/* 3. CORE CASE STUDY SECTIONS */}
      <main className="mt-20 px-6 md:px-[100px] max-w-[1440px] mx-auto w-full space-y-32">
        
        {/* SECTION A: OVERVIEW */}
        <section id="overview" className="scroll-mt-24 max-w-[900px] mx-auto space-y-8">
          <div className="space-y-4">
            <span className="text-xs font-bold uppercase tracking-widest text-[#7B2CBF]">01 / Foundation</span>
            <h2 className="text-3xl font-bold tracking-tight">Executive Overview</h2>
          </div>
          <p className="text-lg leading-relaxed text-[#333333]">
            Tarié introduces real-time systemic intelligence to African local governance. By unifying 
            decentralized civic reporting feeds with an internal automated executive platform, the system synthesizes 
            complex regional data streams into direct, prioritized, and trackable administrative signals.
          </p>
          
          {/* Light/Dark Interface Context Toggle View */}
          <div className="pt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <p className="text-xs font-semibold text-gray-500 uppercase">Executive Light Desk Configuration</p>
              <img src="/images/Overview_Governance Intelligence.jpg" alt="Light mode UI" className="rounded-xl border border-gray-200 shadow-sm w-full" />
            </div>
            <div className="space-y-2">
              <p className="text-xs font-semibold text-gray-500 uppercase">Command Center Dark Configuration</p>
              <img src="/images/Overview_Governance Intelligence_darkmode.jpg" alt="Dark mode UI" className="rounded-xl border border-gray-900 shadow-sm w-full" />
            </div>
          </div>
        </section>

        <hr className="border-[#E0DCD5]" />

        {/* SECTION B: PROBLEM STATEMENT */}
        <section id="problem-statement" className="scroll-mt-24 max-w-[900px] mx-auto space-y-8">
          <div className="space-y-4">
            <span className="text-xs font-bold uppercase tracking-widest text-[#7B2CBF]">02 / The Friction</span>
            <h2 className="text-3xl font-bold tracking-tight">The Problem Statement</h2>
          </div>
          <p className="text-lg leading-relaxed text-[#333333]">
            Traditional civic frameworks break down because they operate unilaterally. Citizen platforms collect reports that 
            disappear into unmonitored backlogs, while state commissioners and ministries operate blindly, buried beneath 
            outdated, manual, pen-and-paper feedback loops. There is a fundamental visibility gap between grassroots issues 
            and active executive power.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center pt-6">
            <div className="md:col-span-5 flex justify-center">
              <img src="/images/mobile_01.jpg" alt="Tarié Citizen Interface - Bridge the Gap" className="rounded-[32px] shadow-xl max-w-[280px] w-full border border-gray-800" />
            </div>
            <div className="md:col-span-7 space-y-4">
              <h3 className="text-xl font-bold">Bridging the Accountability Gap</h3>
              <p className="text-md text-[#555555] leading-relaxed">
                The mobile ecosystem focuses heavily on clean, immediate civic onboarding. By reducing friction down to single-tap 
                localized reporting pipelines, citizens change from passive observers into active nodes in a unified state monitoring web.
              </p>
            </div>
          </div>
        </section>

        <hr className="border-[#E0DCD5]" />

        {/* SECTION C: THE SYSTEMS PROBLEM */}
        <section id="the-systems-problem" className="scroll-mt-24 max-w-[900px] mx-auto space-y-8">
          <div className="space-y-4">
            <span className="text-xs font-bold uppercase tracking-widest text-[#7B2CBF]">03 / System Architecture</span>
            <h2 className="text-3xl font-bold tracking-tight">The Systems Problem: Discrepancy & Waste</h2>
          </div>
          <p className="text-lg leading-relaxed text-[#333333]">
            Governance fails when capital allocation operates independently of physical reality. Millions are assigned to public 
            infrastructure projects that sit stalled, incomplete, or completely unstarted on the ground, while official reports 
            falsely register them as "on track."
          </p>
          
          <div className="space-y-4 pt-4">
            <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
              <h4 className="text-sm font-bold text-gray-500 uppercase mb-4">Live Platform Implementation: Discrepancy Tracker</h4>
              <img src="/images/Project Accountability.jpg" alt="Projects and Discrepancy Tracking System" className="w-full h-auto rounded-lg" />
            </div>
            <p className="text-sm text-[#666666] italic">
              The Projects & Discrepancy dashboard explicitly highlights systemic friction points by cross-referencing multi-billion Naira 
              budget sheets directly against live localized verification workflows.
            </p>
          </div>
        </section>

        <hr className="border-[#E0DCD5]" />

        {/* SECTION D: THE INNOVATION */}
        <section id="the-innovation" className="scroll-mt-24 max-w-[900px] mx-auto space-y-8">
          <div className="space-y-4">
            <span className="text-xs font-bold uppercase tracking-widest text-[#7B2CBF]">04 / Intelligent Automation</span>
            <h2 className="text-3xl font-bold tracking-tight">The Innovation: Tarié Governance Intelligence</h2>
          </div>
          <p className="text-lg leading-relaxed text-[#333333]">
            Instead of requiring ministries to sift manually through thousands of disjointed requests, an intelligent analytical 
            framework parses incoming multi-modal raw telemetry data, converts unstructured narratives into categorized signals, 
            and maps out real-time relative risk thresholds across all 25 local government areas (LGAs).
          </p>

          <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm space-y-4">
            <h4 className="text-sm font-bold text-gray-500 uppercase">Analyst Workspace & Natural Language Query Interface</h4>
            <img src="/images/Intelligence _ AI Analyst.jpg" alt="Tarié AI Agent Analyst Workspace" className="w-full h-auto rounded-lg" />
            <p className="text-sm text-[#555555] leading-relaxed">
              State commissioners run complex cross-departmental queries via conversational AI interfaces, getting immediate regional breakdown 
              matrices without manual spreadsheet formatting.
            </p>
          </div>
        </section>

        <hr className="border-[#E0DCD5]" />

        {/* SECTION E: THE PRODUCT FLOW */}
        <section id="the-product-flow" className="scroll-mt-24 max-w-[900px] mx-auto space-y-8">
          <div className="space-y-4">
            <span className="text-xs font-bold uppercase tracking-widest text-[#7B2CBF]">05 / Operational Mechanics</span>
            <h2 className="text-3xl font-bold tracking-tight">The Product Flow & Operational Escalations</h2>
          </div>
          <p className="text-lg leading-relaxed text-[#333333]">
            A report moves gracefully from citizen submission to structural triage. Infrastructure breakdowns, critical emergency alerts, 
            and localized corruption reports are dynamically cataloged by priority index scores, enabling direct, single-click 
            administrative delegation to specific departments.
          </p>

          <div className="grid grid-cols-1 gap-8 pt-4">
            <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm space-y-2">
              <span className="text-xs font-bold text-gray-400 uppercase">Step 1: Consolidated Intake (Network Feed)</span>
              <img src="/images/Citizens Reports.jpg" alt="Citizen Reports Master Network Feed UI" className="w-full h-auto rounded-lg" />
            </div>
            
            <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm space-y-2">
              <span className="text-xs font-bold text-gray-400 uppercase">Step 2: Automated High-Priority Escalation Matrix</span>
              <img src="/images/Alerts _ Escalations _png.jpg" alt="Alerts and High Priority Escalations Dashboard" className="w-full h-auto rounded-lg" />
            </div>
          </div>
        </section>

        <hr className="border-[#E0DCD5]" />

        {/* SECTION F: ONGOING LEARNING */}
        <section id="ongoing-learning" className="scroll-mt-24 max-w-[900px] mx-auto space-y-8">
          <div className="space-y-4">
            <span className="text-xs font-bold uppercase tracking-widest text-[#7B2CBF]">06 / Long-term Growth</span>
            <h2 className="text-3xl font-bold tracking-tight">Ongoing Learning & Participation Dynamics</h2>
          </div>
          <p className="text-lg leading-relaxed text-[#333333]">
            True product adoption is built on transparency loops. By calculating civic engagement through a live "Participation Pulse," 
            the platform accurately tracks performance scorecards, regional responsiveness metrics, and systemic civic trust growth indexes.
          </p>

          <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm space-y-4">
            <h4 className="text-sm font-bold text-gray-500 uppercase">Demographics & Regional Civic Leaderboards</h4>
            <img src="/images/Democraphics & Participation.jpg" alt="Demographics and Citizen Participation Metrics Dashboard" className="w-full h-auto rounded-lg" />
          </div>
        </section>

      </main>

      {/* 4. FLOATING PERSISTENT NAVIGATION BAR */}
      <nav className="fixed bottom-6 left-1/2 transform -translate-x-1/2 z-50 bg-[#7B2CBF] text-white px-6 py-3 rounded-full shadow-xl flex items-center gap-4 text-sm font-medium border border-[#9D4EDD] max-w-[95vw] overflow-x-auto whitespace-nowrap scrollbar-none">
        {[
          { id: 'overview', label: 'Overview' },
          { id: 'problem-statement', label: 'Problem Statement' },
          { id: 'the-systems-problem', label: 'The Systems Problem' },
          { id: 'the-innovation', label: 'The Innovation' },
          { id: 'the-product-flow', label: 'The Product Flow' },
          { id: 'ongoing-learning', label: 'Ongoing Learning' }
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => scrollToSection(tab.id)}
            className={`px-3 py-1.5 rounded-full transition-all duration-200 ${
              activeTab === tab.id 
                ? 'bg-white text-[#7B2CBF] font-bold shadow-sm' 
                : 'opacity-75 hover:opacity-100 text-white'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </nav>

    </div>
  );
}

// OMNI-EXPORT PROTECTION LAYER
export default TarieComponent;
export { TarieComponent as Page };
export { TarieComponent as TarieCaseStudy };
export { TarieComponent as TarieComponent };
export { TarieComponent as TariePageContent };