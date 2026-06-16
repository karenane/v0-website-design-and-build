/**
 * Highlight — a solid deep-terracotta marker drawn behind a word or phrase, with
 * white text. An alternative to <Squiggle> for emphasising inline text. The
 * box-decoration-break keeps the marker intact (padding + rounded ends on every
 * line) when the phrase wraps, so it stays clean on narrow screens. Uses the same
 * deep terracotta (#b25533) as the inverted callout cards for white-text contrast.
 */
export function Highlight({ children }: { children: React.ReactNode }) {
  return (
    <span className="[-webkit-box-decoration-break:clone] [box-decoration-break:clone] rounded-[0.2em] bg-[#b25533] px-1.5 py-0.5 font-medium text-white">
      {children}
    </span>
  )
}
