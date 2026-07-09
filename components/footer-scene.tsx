/* The site's closing shot: a blossom-tree meadow photograph
   (public/footer-vista.avif) that slowly zooms in and out toward the lone
   pink tree — Ken Burns style, like the reference footer — with two birds
   crossing the sky, petals drifting down, and the giant "Karenane Iyakoregha"
   wordmark floating just above the bottom edge. The wordmark's leading "K" is the
   discreet, unmarked entry to the admin dashboard (/admin/codes) — it moved
   here from the old content row's "E"; still password-gated server-side.

   The photo can't re-light itself in dark mode, so .dark re-grades it with
   --footer-photo-filter + --footer-photo-tint (twilight dim + indigo wash);
   the drawn overlays theme through the remaining --footer-* variables. All
   keyframes (zoom, petal fall, flight paths, wing flaps) live in globals.css,
   disabled under prefers-reduced-motion. Petals and gulls animate OUTSIDE the
   zoom layer so their paths don't compound with the transform. */

import Link from 'next/link'

const v = (name: string) => `var(--footer-${name})`

/* Petals shed across the footer; a/b sway in opposite directions, "far" ones
   are smaller + blurred for depth, non-mobile ones hide at <md. */
const PETALS: { left: string; w: number; dur: number; delay: number; b?: boolean; far?: boolean; mobile?: boolean }[] = [
  { left: '6%', w: 15, dur: 13, delay: -3, mobile: true },
  { left: '15%', w: 11, dur: 16, delay: -9, b: true, far: true },
  { left: '26%', w: 16, dur: 12, delay: -6, mobile: true },
  { left: '37%', w: 10, dur: 17, delay: -12, b: true, far: true },
  { left: '48%', w: 14, dur: 14, delay: -1, mobile: true },
  { left: '58%', w: 12, dur: 15, delay: -8, b: true },
  { left: '68%', w: 15, dur: 12.5, delay: -5, mobile: true },
  { left: '78%', w: 10, dur: 18, delay: -11, far: true },
  { left: '88%', w: 14, dur: 13.5, delay: -7, b: true, mobile: true },
  { left: '95%', w: 13, dur: 16.5, delay: -2 },
]

/* Static film grain + vignette over the whole band — sitting still while the
   photo breathes underneath is what makes the zoom read as camera. */
function GrainSvg() {
  return (
    <svg className="absolute inset-0 z-20 h-full w-full">
      <defs>
        <filter id="fs-grain">
          <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="2" seed="11" />
          <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.7 0" />
        </filter>
        <radialGradient id="fs-vig" cx="0.5" cy="0.42" r="0.8">
          <stop offset="0.55" stopColor="rgba(24, 14, 20, 0)" />
          <stop offset="1" stopColor="rgba(24, 14, 20, 0.18)" />
        </radialGradient>
      </defs>
      <rect width="100%" height="100%" filter="url(#fs-grain)" opacity="0.04" />
      <rect width="100%" height="100%" fill="url(#fs-vig)" />
    </svg>
  )
}

/* Bird silhouette: long tapered wings bent at the wrist, slender body with a
   thin beak and short tail — reads as a real bird at footer distance. */
function GullSvg({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 96 40" className={className}>
      <g style={{ fill: v('bird') }}>
        <path
          className="footer-bird-wing-l"
          d="M48 21 C42 13 34 7 24 4.5 C16 2.5 8 3 4 4.5 C10 8 17 12 25 15.5 C33 19 41 21.5 48 22.5 Z"
        />
        <path
          className="footer-bird-wing-r"
          d="M48 21 C54 13 62 7 72 4.5 C80 2.5 88 3 92 4.5 C86 8 79 12 71 15.5 C63 19 55 21.5 48 22.5 Z"
        />
        <path d="M58 21.5 C53 18 44 17 36 18.5 L27 20 C24 20.5 22 21.2 20 20.8 L14 19.8 L20.5 22.6 C27 25.2 41 26 51 24.4 L57 23.4 L63 27 L60.5 22.6 L63 18 Z" />
      </g>
    </svg>
  )
}

export function FooterScene() {
  return (
    <div className="pointer-events-none relative min-h-[420px] select-none overflow-hidden md:min-h-[600px]">
      {/* Everything decorative lives in one aria-hidden layer; the wordmark
          below stays exposed because it carries the admin link */}
      <div aria-hidden="true" className="absolute inset-0">
        {/* The photograph breathing in and out toward the blossom tree
            (transform-origin sits on its canopy) */}
        <div className="footer-scene absolute inset-0">
          <img
            src="/footer-vista.avif"
            alt=""
            className="absolute inset-0 h-full w-full object-cover"
            style={{ objectPosition: '58% 58%', filter: 'var(--footer-photo-filter)' }}
          />
          {/* Grade layer: warm lift by day, indigo twilight wash after dark */}
          <div className="absolute inset-0" style={{ background: 'var(--footer-photo-tint)' }} />
        </div>

        {/* Scrim so the wordmark holds contrast over bright surf and sand */}
        <div
          className="absolute inset-x-0 bottom-0 z-10 h-[46%]"
          style={{ background: 'var(--footer-scrim)' }}
        />

        {/* Petals drifting down across the scene, outside the zoom layer */}
        {PETALS.map((p, i) => (
          <div
            key={i}
            className={`${p.b ? 'footer-petal-b' : 'footer-petal-a'} absolute z-20 ${p.mobile ? '' : 'hidden md:block'}`}
            style={{
              left: p.left,
              top: '-40px',
              animationDuration: `${p.dur}s`,
              animationDelay: `${p.delay}s`,
              filter: p.far ? 'blur(1px)' : undefined,
            }}
          >
            <svg viewBox="0 0 16 16" style={{ width: p.w, height: p.w }}>
              <path d="M8 1 C11.6 3.6 13.2 7.6 8 15 C2.8 7.6 4.4 3.6 8 1 Z" style={{ fill: v('petal') }} opacity="0.92" />
            </svg>
          </div>
        ))}

        <GrainSvg />

        {/* Fade into the page background at the seam with the page above */}
        <div
          className="absolute inset-x-0 top-0 z-30 h-24"
          style={{ background: 'linear-gradient(to bottom, var(--background), transparent)' }}
        />

        {/* Two gulls at different heights and speeds, outside the zoom so
            their paths stay steady */}
        <div className="footer-bird absolute z-40" style={{ left: '-100px', top: '13%' }}>
          <GullSvg className="h-5 w-12 md:h-7 md:w-16" />
        </div>
        <div
          className="footer-bird absolute z-40"
          style={{ left: '-100px', top: '22%', animationDuration: '25s', animationDelay: '-9s' }}
        >
          <GullSvg className="h-4 w-9 md:h-5 md:w-12" />
        </div>
      </div>

      {/* Giant wordmark, floating just above the bottom edge so the full name
          reads. The "K" quietly opens the admin dashboard — looks like the
          rest of the name. */}
      <div className="absolute inset-x-0 bottom-[6%] z-10 flex justify-center">
        <span className="footer-wordmark whitespace-nowrap font-heading font-medium">
          <Link
            href="/admin/codes"
            aria-label="Admin"
            className="pointer-events-auto cursor-text text-inherit no-underline"
          >
            K
          </Link>
          arenane Iyakoregha
        </span>
      </div>
    </div>
  )
}
