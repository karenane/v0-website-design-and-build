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

// Horizontal stepper — slides sideways when the row is wider than the viewport
export function TariePipelineFlow() {
  return (
    <div className="w-full">
      <p className="font-mono text-[10px] tracking-[0.2em] text-[#ABABAB] dark:text-zinc-500 uppercase mb-8">
        How It Works
      </p>

      <div
        className="overflow-x-auto pb-3 -mx-6 px-6 lg:-mx-10 lg:px-10 snap-x"
        style={{ scrollbarWidth: 'thin' }}
      >
        <div className="flex items-stretch w-max xl:w-full">
          {steps.map((step, i) => (
            <div
              key={step.number}
              className="flex flex-col w-[240px] xl:w-auto xl:flex-1 flex-shrink-0 pr-8 last:pr-0 snap-start"
            >
              {/* Number + horizontal connector */}
              <div className="flex items-center mb-5">
                <div className="w-8 h-8 rounded-full border border-[var(--highlight)]/40 bg-[var(--highlight)]/[0.04]
                                flex items-center justify-center flex-shrink-0">
                  <span className="font-mono text-[10px] text-[var(--highlight)]">{step.number}</span>
                </div>
                {i < steps.length - 1 && (
                  <div className="h-px flex-1 bg-[var(--highlight)]/20 ml-3" />
                )}
              </div>

              <p className="text-sm font-semibold text-[#1A1A1A] dark:text-white mb-1">
                {step.label}
              </p>
              <p className="text-sm text-[#666] dark:text-zinc-400 leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
