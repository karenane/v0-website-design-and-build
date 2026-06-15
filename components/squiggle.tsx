/**
 * Squiggle — the hand-drawn terracotta underline used to emphasise a word in a
 * heading. This is the standard highlight treatment across the site (hero on
 * /work, /ventures, and the Tarié case study). Prefer this over circling or
 * recolouring the word so the accent reads consistently everywhere.
 */
export function Squiggle({ children }: { children: React.ReactNode }) {
  return (
    <span className="relative inline-block">
      {children}
      <svg
        aria-hidden="true"
        viewBox="0 0 100 12"
        preserveAspectRatio="none"
        className="absolute -bottom-[0.1em] left-0 h-[0.22em] w-full text-highlight"
      >
        <path
          d="M2 8.5C12 3.5 22 9.5 32 7.5S52 3 62 6.5s26 4 36-2.5"
          fill="none"
          stroke="currentColor"
          strokeWidth="3.5"
          strokeLinecap="round"
        />
      </svg>
    </span>
  )
}
