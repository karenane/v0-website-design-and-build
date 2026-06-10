"use client";
import React from 'react';

const TarieCaseStudy = () => {
  return (
    <div className="relative min-h-screen bg-[#FDFBF7] text-[#0A0A0A] font-sans antialiased pb-24">
      
      {/* 1. BACK TO WORK BUTTON & HEADER SECTION */}
      {/* Side padding enforced at 100px to maintain readable line widths and keep content centered */}
      <header className="pt-8 pb-16 px-[100px] max-w-[1440px] mx-auto w-full">
        
        {/* Back to Work Link (Moved right above the title section) */}
        <a 
          href="/work" 
          className="inline-flex items-center text-xs font-medium uppercase tracking-wider text-[#666666] hover:text-black transition-colors duration-200 mb-12"
        >
          ← Back to Work
        </a>

        {/* Header Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Title and Metadata */}
          <div className="lg:col-span-7 space-y-6">
            <h1 className="text-5xl lg:text-6xl font-bold tracking-tight leading-[1.1] text-black">
              Tarié — Modernizing Governance Systems for Africa
            </h1>
            
            <div className="space-y-2 text-[#444444] text-base font-medium">
              <p>Founder • End-to-End Product Designer • Systems Thinker • Design Engineer</p>
              <p className="text-sm text-[#888888]">2023 – Present</p>
            </div>

            {/* Active Pilot Status Badge */}
            <div className="inline-flex items-center gap-2 bg-[#E6F4EA] text-[#137333] px-3 py-1.5 rounded-full text-xs font-semibold tracking-wide border border-[#CEEAD6]">
              <span className="w-2 h-2 rounded-full bg-[#1EA64B] animate-pulse"></span>
              Pilot Active — Delta State, Nigeria
            </div>
          </div>

          {/* Right Column: Core Competencies */}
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

      {/* 2. HERO IMAGE (FULL BLEED) */}
      {/* Breaks out of the 100px container bounds entirely with no dividers */}
      <section className="w-full w-screen left-1/2 right-1/2 -ml-[50vw] -mr-[50vw] relative">
        <img 
          src="/images/Overview_Governance Intelligence.jpg" 
          alt="Tarié Governance Intelligence Executive Overview Dashboard" 
          className="w-full h-auto object-cover object-top max-h-[85vh] shadow-md"
        />
      </section>

      {/* 3. OVERVIEW / NUMBERS SECTION */}
      {/* Immediately follows the full-bleed image with no line breaks or dividers */}
      <main className="mt-20 px-[100px] max-w-[1440px] mx-auto w-full">
        <div className="max-w-[800px] mx-auto space-y-8">
          <h2 className="text-3xl font-bold tracking-tight">Overview</h2>
          <p className="text-lg leading-relaxed text-[#333333]">
            {/* Context/copy for the summary metrics view goes here */}
            Tarié introduces real-time systemic intelligence to local governance. By unifying 
            decentralized civic feeds with predictive AI frameworks, the platform synthesizes complex localized data streams 
            into actionable administrative signals.
          </p>
          
          {/* Add your project numbers / details timeline blocks down here... */}
        </div>
      </main>

      {/* 4. PERSISTENT FLOATING ACTION MENU */}
      {/* Centered dynamically at the bottom of the viewport as the core case-study navigational anchor */}
      <nav className="fixed bottom-6 left-1/2 transform -translate-x-1/2 z-50 bg-[#7B2CBF] text-white px-6 py-3 rounded-full shadow-lg flex items-center gap-6 text-sm font-medium border border-[#9D4EDD]">
        <button className="opacity-100 font-bold px-2 py-0.5 bg-white text-[#7B2CBF] rounded-full">Overview</button>
        <button className="opacity-80 hover:opacity-100 transition-opacity">Problem Statement</button>
        <button className="opacity-80 hover:opacity-100 transition-opacity">The Systems Problem</button>
        <button className="opacity-80 hover:opacity-100 transition-opacity">The Innovation</button>
        <button className="opacity-80 hover:opacity-100 transition-opacity">The Product Flow</button>
        <button className="opacity-80 hover:opacity-100 transition-opacity">Ongoing Learning</button>
      </nav>

    </div>
  );
};

export default TarieCaseStudy;