import React from 'react'

const steps = [
  {
    number: '01',
    label: 'Citizen Input',
    description: 'Citizens report issues, propose projects, and track development via the Tarié app.',
  },
  {
    number: '02',
    label: 'AI Processing',
    description: 'Reports are synthesised, categorised, and prioritised by the Governance Intelligence layer.',
  },
  {
    number: '03',
    label: 'Signal Escalation',
    description: 'High-priority civic signals are escalated to the relevant LGA or government official.',
  },
  {
    number: '04',
    label: 'Government Response',
    description: 'Officials act on verified issues and communicate outcomes back through the platform.',
  },
  {
    number: '05',
    label: 'Accountability Loop',
    description: 'Citizens track resolutions in real time, closing the feedback loop between people and power.',
  },
]

export function TariePipelineFlow() {
  return (
    <div className="w-full">
      <p className="font-mono text-[10px] tracking-[0.2em] text-[#ABABAB] uppercase mb-8">
        How It Works
      </p>
      <div className="relative flex flex-col gap-0">
        {steps.map((step, i) => (
          <div key={step.number} className="flex gap-6 group">
            {/* Left: number + connector line */}
            <div className="flex flex-col items-center">
              <div className="w-8 h-8 rounded-full border border-[#7C3AED]/40 bg-[#7C3AED]/[0.04]
                              flex items-center justify-center flex-shrink-0">
                <span className="font-mono text-[10px] text-[#7C3AED]">{step.number}</span>
              </div>
              {i < steps.length - 1 && (
                <div className="w-px flex-1 bg-[#7C3AED]/20 my-1 min-h-[2rem]" />
              )}
            </div>
            {/* Right: content */}
            <div className="pb-8">
              <p className="text-sm font-semibold text-[#1A1A1A] dark:text-white mb-1">
                {step.label}
              </p>
              <p className="text-sm text-[#666] dark:text-zinc-400 leading-relaxed">
                {step.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}