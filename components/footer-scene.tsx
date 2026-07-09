/* The site's closing shot: a real golden-hour beach photograph
   (public/footer-vista.jpg) that slowly zooms in and out toward the surf —
   Ken Burns style, like the reference footer — with a drawn white workstation
   (and its cat-on-screen mascot) sitting on the open sand, two gulls crossing
   the sky, a monarch butterfly, petals drifting down, and the giant
   "Karenane" wordmark bleeding off the bottom edge.

   The photo can't re-light itself in dark mode, so .dark re-grades it with
   --footer-photo-filter + --footer-photo-tint (twilight dim + indigo wash);
   the drawn overlays still theme through the remaining --footer-* variables.
   All keyframes (zoom, petal fall, flight paths, wing flaps, cat blink) live
   in globals.css, disabled under prefers-reduced-motion. The workstation sits
   INSIDE the zoom layer so it moves with the sand it stands on; petals and
   creatures animate OUTSIDE it so their paths don't compound with the zoom.
   Decorative only, so the whole band is aria-hidden. */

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

/* White workstation after the reference photo: ergonomic chair (back to us),
   desk with drawer cabinet, mug, keyboard, plant, and the monitor with the
   cat mascot peeking from its box. Drawn once, dropped onto the sand. */
function WorkstationSvg({ className }: { className?: string }) {
  return (
    <svg viewBox="24 -6 384 176" className={className}>
      {/* Ground contact shadows */}
      <ellipse cx="88" cy="152" rx="54" ry="7" fill="#000" opacity="0.16" />
      <ellipse cx="278" cy="162" rx="132" ry="9" fill="#000" opacity="0.16" />

      {/* Warm spill from the screen, strongest at dusk */}
      <ellipse cx="284" cy="56" rx="76" ry="44" style={{ fill: v('screen-glow') }} filter="url(#fs-glow)" opacity="0.6" />
      <defs>
        <filter id="fs-glow" x="-60%" y="-60%" width="220%" height="220%">
          <feGaussianBlur stdDeviation="12" />
        </filter>
      </defs>

      {/* Ergonomic chair, back view: star base, seat, tall back, headrest */}
      <g>
        <g style={{ stroke: v('chair-2') }} strokeWidth="5" strokeLinecap="round">
          <path d="M88 126 L54 144" />
          <path d="M88 126 L122 144" />
          <path d="M88 126 L72 150" />
          <path d="M88 126 L104 150" />
        </g>
        <circle cx="54" cy="146" r="4" style={{ fill: v('chair-2') }} />
        <circle cx="122" cy="146" r="4" style={{ fill: v('chair-2') }} />
        <circle cx="72" cy="152" r="4" style={{ fill: v('chair-2') }} />
        <circle cx="104" cy="152" r="4" style={{ fill: v('chair-2') }} />
        <rect x="84" y="100" width="8" height="28" rx="2" style={{ fill: v('chair-2') }} />
        <rect x="50" y="86" width="76" height="15" rx="7" style={{ fill: v('chair') }} />
        <rect x="32" y="58" width="10" height="34" rx="5" style={{ fill: v('chair-2') }} />
        <rect x="134" y="58" width="10" height="34" rx="5" style={{ fill: v('chair-2') }} />
        <rect x="46" y="12" width="84" height="80" rx="17" style={{ fill: v('chair') }} />
        <rect
          x="56"
          y="22"
          width="64"
          height="60"
          rx="11"
          fill="none"
          style={{ stroke: v('chair-2') }}
          strokeWidth="2.5"
        />
        <rect x="62" y="0" width="52" height="16" rx="8" style={{ fill: v('chair') }} />
      </g>

      {/* White desk with slim legs */}
      <rect x="170" y="111" width="6" height="48" style={{ fill: v('desk-leg') }} />
      <rect x="380" y="111" width="6" height="48" style={{ fill: v('desk-leg') }} />
      <rect x="160" y="106" width="236" height="5" style={{ fill: v('desk-edge') }} />
      <rect x="160" y="96" width="236" height="10" rx="3" style={{ fill: v('desk') }} />

      {/* Drawer cabinet under the right side */}
      <rect x="306" y="116" width="62" height="44" rx="6" style={{ fill: v('cabinet') }} />
      <rect x="314" y="130" width="46" height="2" fill="#000" opacity="0.1" />
      <rect x="314" y="144" width="46" height="2" fill="#000" opacity="0.1" />
      <rect x="330" y="122" width="14" height="3" rx="1.5" style={{ fill: v('cabinet-handle') }} />
      <rect x="330" y="136" width="14" height="3" rx="1.5" style={{ fill: v('cabinet-handle') }} />

      {/* Mug + keyboard + potted plant on the desktop */}
      <rect x="166" y="84" width="13" height="12" rx="2" style={{ fill: v('mug') }} />
      <circle cx="181" cy="90" r="3.5" fill="none" style={{ stroke: v('mug') }} strokeWidth="2.5" />
      <rect x="184" y="89" width="46" height="8" rx="4" style={{ fill: v('keyboard') }} />
      <rect x="188" y="92" width="38" height="1.4" fill="#000" opacity="0.1" />
      <g style={{ fill: v('plant') }}>
        <circle cx="356" cy="72" r="7" />
        <circle cx="349" cy="68" r="5.5" />
        <circle cx="363" cy="68" r="5.5" />
        <circle cx="356" cy="62" r="5" />
      </g>
      <rect x="348" y="83" width="16" height="13" rx="3" style={{ fill: v('pot') }} />

      {/* Monitor with the cat mascot peeking from its box on screen */}
      <rect x="263" y="93" width="42" height="4" rx="2" style={{ fill: v('monitor') }} />
      <rect x="279" y="82" width="10" height="12" style={{ fill: v('monitor') }} />
      <rect x="232" y="24" width="104" height="58" rx="5" style={{ fill: v('monitor') }} />
      <rect x="237" y="29" width="94" height="48" rx="2" style={{ fill: v('screen') }} />
      <g>
        {/* caption block, like the reference's "enjoy with your friends" */}
        <rect x="246" y="46" width="26" height="3" rx="1.5" fill="#b7ad9c" />
        <rect x="246" y="52" width="20" height="3" rx="1.5" fill="#cbc2af" />
        {/* cat: ears, head, blinking eyes, paws on the box edge */}
        <path d="M297 39 L294 29.5 L302 34.5 Z" fill="#17171b" />
        <path d="M313 39 L316 29.5 L308 34.5 Z" fill="#17171b" />
        <circle cx="305" cy="46" r="10" fill="#17171b" />
        <g className="footer-cat-eyes">
          <circle cx="300.5" cy="46" r="4" fill="#e3d84f" />
          <circle cx="309.5" cy="46" r="4" fill="#e3d84f" />
          <circle cx="300.5" cy="46.5" r="1.7" fill="#17171b" />
          <circle cx="309.5" cy="46.5" r="1.7" fill="#17171b" />
          <circle cx="299.5" cy="44.6" r="0.7" fill="#fff" />
          <circle cx="308.5" cy="44.6" r="0.7" fill="#fff" />
        </g>
        <rect x="288" y="54" width="34" height="20" rx="3" fill="#f0a93f" />
        <rect x="288" y="54" width="34" height="5" rx="2.5" fill="#e0972f" />
        <rect x="297" y="52.5" width="5" height="3.5" rx="1.75" fill="#17171b" />
        <rect x="307" y="52.5" width="5" height="3.5" rx="1.75" fill="#17171b" />
      </g>
    </svg>
  )
}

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

function ButterflySvg() {
  return (
    <svg viewBox="0 0 64 48" className="h-9 w-12 md:h-10 md:w-14">
      {/* Left wing pair (folds toward the body via .footer-wing-l) */}
      <g className="footer-wing-l">
        <path
          d="M30 20 C18 4 4 6 3 16 C2 24 14 27 29 25 Z"
          fill="#e2822f"
          stroke="#26160d"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <path
          d="M29 26 C16 26 6 32 9 40 C12 46 24 42 30 30 Z"
          fill="#d97824"
          stroke="#26160d"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <path d="M28 22 L10 14 M28 23 L8 20 M28 27 L13 38" stroke="#26160d" strokeWidth="1" />
        <circle cx="7" cy="12" r="1" fill="#fdf6ea" />
        <circle cx="4" cy="18" r="1" fill="#fdf6ea" />
        <circle cx="10" cy="41" r="1" fill="#fdf6ea" />
      </g>
      {/* Right wing pair — same art mirrored; flap animates the outer group */}
      <g className="footer-wing-r">
        <g transform="scale(-1 1) translate(-64 0)">
          <path
            d="M30 20 C18 4 4 6 3 16 C2 24 14 27 29 25 Z"
            fill="#e2822f"
            stroke="#26160d"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path
            d="M29 26 C16 26 6 32 9 40 C12 46 24 42 30 30 Z"
            fill="#d97824"
            stroke="#26160d"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path d="M28 22 L10 14 M28 23 L8 20 M28 27 L13 38" stroke="#26160d" strokeWidth="1" />
          <circle cx="7" cy="12" r="1" fill="#fdf6ea" />
          <circle cx="4" cy="18" r="1" fill="#fdf6ea" />
          <circle cx="10" cy="41" r="1" fill="#fdf6ea" />
        </g>
      </g>
      {/* Body + antennae */}
      <ellipse cx="32" cy="25" rx="3" ry="10" fill="#2b1c12" />
      <circle cx="32" cy="14" r="3" fill="#2b1c12" />
      <path d="M31 12 C28 8 25 6 22 6 M33 12 C36 8 39 6 42 6" stroke="#2b1c12" strokeWidth="1.2" fill="none" />
    </svg>
  )
}

/* Gull silhouette: long tapered wings bent at the wrist, slender body with a
   thin beak and short tail — reads as a real seabird at footer distance. */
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
    <div
      aria-hidden="true"
      className="pointer-events-none relative min-h-[420px] select-none overflow-hidden md:min-h-[600px]"
    >
      {/* The photograph + everything standing on it, breathing in and out
          toward the surf (transform-origin sits on the water line) */}
      <div className="footer-scene absolute inset-0">
        <img
          src="/footer-vista.jpg"
          alt=""
          className="absolute inset-0 h-full w-full object-cover"
          style={{ objectPosition: '50% 62%', filter: 'var(--footer-photo-filter)' }}
        />
        {/* Grade layer: warm lift by day, indigo twilight wash after dark */}
        <div className="absolute inset-0" style={{ background: 'var(--footer-photo-tint)' }} />

        {/* Workstation parked on the open sand, moving with the ground */}
        <div className="absolute bottom-[21%] left-[5%] w-[250px] md:bottom-[19%] md:left-[6%] md:w-[330px]">
          <WorkstationSvg className="h-auto w-full" />
        </div>
      </div>

      {/* Scrim so the wordmark holds contrast over bright surf and sand */}
      <div
        className="absolute inset-x-0 bottom-0 z-10 h-[46%]"
        style={{ background: 'var(--footer-scrim)' }}
      />

      {/* Giant wordmark, Auria-style: anchored to the bottom and cut off */}
      <div className="absolute inset-x-0 bottom-0 z-10 flex justify-center">
        <span className="footer-wordmark font-heading font-extrabold">Karenane</span>
      </div>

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

      {/* Fade into the page background at the seam with the content row */}
      <div
        className="absolute inset-x-0 top-0 z-30 h-24"
        style={{ background: 'linear-gradient(to bottom, var(--background), transparent)' }}
      />

      {/* Creatures fly outside the zoom so their paths stay steady:
          two gulls at different heights/speeds + the monarch */}
      <div className="footer-bird absolute z-40" style={{ left: '-100px', top: '13%' }}>
        <GullSvg className="h-5 w-12 md:h-7 md:w-16" />
      </div>
      <div
        className="footer-bird absolute z-40"
        style={{ left: '-100px', top: '22%', animationDuration: '25s', animationDelay: '-9s' }}
      >
        <GullSvg className="h-4 w-9 md:h-5 md:w-12" />
      </div>
      <div className="footer-butterfly absolute z-40" style={{ left: '-60px', top: '34%' }}>
        <div className="footer-butterfly-bob">
          <ButterflySvg />
        </div>
      </div>
    </div>
  )
}
