/**
 * Squiggle — highlighter-marker treatment for emphasised words. A bright
 * marker-coloured background is drawn behind the wrapped text, with
 * box-decoration-break keeping the marker intact on every line. Adapts to
 * light/dark via --marker / --marker-text.
 */
export function Squiggle({ children }: { children: React.ReactNode }) {
  return (
    <span
      className="[-webkit-box-decoration-break:clone] [box-decoration-break:clone] rounded-[0.15em] bg-[var(--marker)] px-[0.2em] py-[0.1em] text-[var(--marker-text)]"
    >
      {children}
    </span>
  )
}
