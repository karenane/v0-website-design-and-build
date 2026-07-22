export function MarkerHighlight({ children }: { children: React.ReactNode }) {
  return (
    <span className="marker-highlight relative inline-block">
      {children}
    </span>
  )
}
