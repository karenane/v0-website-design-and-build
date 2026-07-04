/* The site's closing shot: a workstation on a grassy hilltop overlooking a
   misty valley, drawn entirely in SVG/CSS (no image assets). Colors come from
   the --footer-* variables in globals.css so the same markup renders a sunrise
   in light mode and a dusk in dark mode. Animation classes (Ken Burns, mist,
   flight paths, wing flaps) also live in globals.css, all disabled under
   prefers-reduced-motion. Decorative only, so the whole band is aria-hidden. */

const v = (name: string) => `var(--footer-${name})`

function VistaSvg() {
  return (
    <svg
      viewBox="0 0 1440 620"
      preserveAspectRatio="xMidYMax slice"
      className="absolute inset-0 h-full w-full"
    >
      <defs>
        <linearGradient id="fs-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" style={{ stopColor: v('sky-top') }} />
          <stop offset="0.55" style={{ stopColor: v('sky-mid') }} />
          <stop offset="1" style={{ stopColor: v('sky-horizon') }} />
        </linearGradient>
        <radialGradient id="fs-sun" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" style={{ stopColor: v('sun'), stopOpacity: 0.85 }} />
          <stop offset="1" style={{ stopColor: v('sun'), stopOpacity: 0 }} />
        </radialGradient>
      </defs>

      {/* Sky + low sun glow over the valley gap */}
      <rect width="1440" height="620" fill="url(#fs-sky)" />
      <ellipse cx="720" cy="330" rx="470" ry="200" fill="url(#fs-sun)" />

      {/* Far ridges, hazy, converging on the valley */}
      <path
        d="M0 210 C120 185 230 195 340 225 C450 252 560 285 720 322 L720 620 L0 620 Z"
        style={{ fill: v('mtn-far') }}
        opacity="0.9"
      />
      <path
        d="M1440 195 C1330 175 1240 185 1120 215 C1000 244 880 285 720 322 L720 620 L1440 620 Z"
        style={{ fill: v('mtn-far') }}
      />

      {/* River winding out of the valley toward the viewer — only its upper
          meanders show above the foreground hill, so the bends live up high
          and the ribbon fades as it approaches the viewer. */}
      <defs>
        <linearGradient id="fs-river-fade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" style={{ stopColor: v('river'), stopOpacity: 0.85 }} />
          <stop offset="0.55" style={{ stopColor: v('river'), stopOpacity: 0.5 }} />
          <stop offset="1" style={{ stopColor: v('river'), stopOpacity: 0.15 }} />
        </linearGradient>
      </defs>
      <path
        d="M716 322 C702 348 748 366 730 394 C712 424 766 442 748 474 C730 508 790 530 774 570 L766 620 L830 620 C838 566 782 546 800 508 C820 468 760 448 780 414 C798 384 744 368 760 344 C766 334 740 328 728 322 Z"
        fill="url(#fs-river-fade)"
      />

      {/* Mid ridges framing the river */}
      <path
        d="M0 300 C150 270 260 280 380 315 C490 347 580 375 690 402 L690 620 L0 620 Z"
        style={{ fill: v('mtn-mid') }}
      />
      <path
        d="M1440 285 C1320 262 1210 272 1090 305 C980 335 880 372 770 400 L770 620 L1440 620 Z"
        style={{ fill: v('mtn-mid') }}
      />

      {/* Near forested slopes at the edges */}
      <path
        d="M0 380 C120 360 220 380 320 420 C385 446 435 472 470 505 L470 620 L0 620 Z"
        style={{ fill: v('mtn-near') }}
      />
      <path
        d="M1440 370 C1330 355 1230 375 1130 415 C1065 441 1010 470 975 505 L975 620 L1440 620 Z"
        style={{ fill: v('mtn-near') }}
      />
    </svg>
  )
}

/* Grassy hilltop with the desk, chair, laptop and drawer cabinet on its crest. */
function ForegroundSvg() {
  return (
    <svg
      viewBox="0 0 1440 360"
      preserveAspectRatio="xMidYMax slice"
      className="absolute bottom-0 h-[55%] w-full md:h-[57%]"
    >
      {/* Hill mass + lighter crest band */}
      <path
        d="M0 235 C160 205 300 170 480 152 C620 138 700 138 760 142 C920 150 1120 185 1440 250 L1440 360 L0 360 Z"
        style={{ fill: v('grass') }}
      />
      <path
        d="M0 235 C160 205 300 170 480 152 C620 138 700 138 760 142 C920 150 1120 185 1440 250 L1440 276 C1120 212 920 177 760 169 C700 165 620 165 480 179 C300 197 160 231 0 260 Z"
        style={{ fill: v('grass-light') }}
        opacity="0.55"
      />

      {/* Grass blades rooted just below the crest line so they read as tufts
          growing out of the hill, not floating marks. */}
      <g style={{ stroke: v('grass-blade') }} strokeWidth="2.5" strokeLinecap="round" fill="none">
        <path d="M180 246 C178 236 180 228 186 220" />
        <path d="M192 244 C193 235 191 228 185 222" />
        <path d="M204 244 C204 234 208 227 214 222" />
        <path d="M470 172 C468 162 470 154 476 147" />
        <path d="M482 170 C483 161 481 153 476 148" />
        <path d="M900 176 C898 166 900 158 906 151" />
        <path d="M912 174 C913 165 911 157 906 152" />
        <path d="M1180 240 C1178 230 1180 222 1186 215" />
        <path d="M1192 238 C1193 229 1191 221 1186 216" />
        <path d="M1204 240 C1204 230 1208 223 1214 218" />
      </g>

      {/* Wildflowers scattered on the hill (like the reference's white blooms) */}
      <g style={{ fill: v('flower') }}>
        <circle cx="150" cy="252" r="3" />
        <circle cx="176" cy="270" r="2.4" />
        <circle cx="212" cy="246" r="2.2" />
        <circle cx="255" cy="266" r="2.8" />
        <circle cx="1130" cy="256" r="3" />
        <circle cx="1170" cy="240" r="2.3" />
        <circle cx="1215" cy="268" r="2.8" />
        <circle cx="1252" cy="248" r="2.2" />
        <circle cx="1292" cy="272" r="3.2" />
        <circle cx="1330" cy="256" r="2.4" />
      </g>

      {/* Workstation on the crest — chair (back to us) at left, desk at right */}
      <g transform="translate(560 0)">
        {/* Ground contact shadows */}
        <ellipse cx="88" cy="150" rx="56" ry="7" fill="#000" opacity="0.12" />
        <ellipse cx="278" cy="162" rx="132" ry="9" fill="#000" opacity="0.12" />

        {/* Office chair, back view */}
        <g>
          <g style={{ stroke: v('chair') }} strokeWidth="5" strokeLinecap="round">
            <path d="M88 124 L54 142" />
            <path d="M88 124 L122 142" />
            <path d="M88 124 L72 148" />
            <path d="M88 124 L104 148" />
          </g>
          <circle cx="54" cy="144" r="4" style={{ fill: v('chair') }} />
          <circle cx="122" cy="144" r="4" style={{ fill: v('chair') }} />
          <circle cx="72" cy="150" r="4" style={{ fill: v('chair') }} />
          <circle cx="104" cy="150" r="4" style={{ fill: v('chair') }} />
          <rect x="84" y="100" width="8" height="26" rx="2" style={{ fill: v('chair-2') }} />
          <rect x="50" y="90" width="76" height="15" rx="7" style={{ fill: v('chair') }} />
          <rect x="38" y="56" width="10" height="40" rx="5" style={{ fill: v('chair-2') }} />
          <rect x="128" y="56" width="10" height="40" rx="5" style={{ fill: v('chair-2') }} />
          <rect x="46" y="8" width="84" height="88" rx="17" style={{ fill: v('chair') }} />
          <rect
            x="56"
            y="18"
            width="64"
            height="68"
            rx="12"
            fill="none"
            style={{ stroke: v('chair-2') }}
            strokeWidth="2.5"
          />
        </g>

        {/* Desk with thin legs */}
        <rect x="170" y="111" width="6" height="48" style={{ fill: v('desk-leg') }} />
        <rect x="380" y="111" width="6" height="48" style={{ fill: v('desk-leg') }} />
        <rect x="160" y="106" width="236" height="5" style={{ fill: v('desk-edge') }} />
        <rect x="160" y="96" width="236" height="10" rx="3" style={{ fill: v('desk') }} />

        {/* Drawer cabinet under the right side */}
        <rect x="306" y="116" width="62" height="44" rx="6" style={{ fill: v('cabinet') }} />
        <rect x="314" y="136" width="46" height="2" fill="#000" opacity="0.14" />
        <rect x="330" y="126" width="16" height="3.5" rx="1.75" style={{ fill: v('cabinet-handle') }} />

        {/* Open laptop with a few lines of "code" on screen */}
        <rect x="246" y="41" width="76" height="50" rx="5" style={{ fill: v('laptop') }} />
        <rect x="251" y="46" width="66" height="38" rx="2" style={{ fill: v('screen') }} />
        <g>
          <rect x="257" y="52" width="26" height="2.5" rx="1.25" fill="#e08b5f" />
          <rect x="257" y="58" width="38" height="2.5" rx="1.25" fill="#9ac48a" />
          <rect x="261" y="64" width="22" height="2.5" rx="1.25" fill="#86a7cf" />
          <rect x="261" y="70" width="32" height="2.5" rx="1.25" fill="#d9c98f" />
          <rect x="257" y="76" width="18" height="2.5" rx="1.25" fill="#c9c2b8" />
        </g>
        <rect x="240" y="91" width="88" height="5" rx="2.5" style={{ fill: v('laptop') }} />
      </g>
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

function BirdSvg() {
  return (
    <svg viewBox="0 0 48 24" className="h-4 w-8 md:h-5 md:w-10">
      <g style={{ fill: v('bird') }}>
        {/* Wings pivot at the shoulder (transform origins in globals.css) */}
        <path className="footer-bird-wing-l" d="M24 13 C18 5 10 2 3 4 C9 9 16 12 24 14 Z" />
        <path className="footer-bird-wing-r" d="M24 13 C30 5 38 2 45 4 C39 9 32 12 24 14 Z" />
        {/* Body heading left, tiny beak + forked tail */}
        <path d="M31 13 C27 10 19 10 13 13 L9 13.6 L13 15 C19 17 27 16.5 31 14.5 L36 17 L34 13.8 L36 11 Z" />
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
      {/* Everything in here breathes together under the Ken Burns zoom */}
      <div className="footer-scene absolute inset-0">
        <VistaSvg />

        {/* Drifting mist banks over the valley */}
        <div
          className="footer-mist"
          style={{ left: '-10%', top: '46%', width: '120%', height: '60px', opacity: 0.5, filter: 'blur(40px)', animationDuration: '26s' }}
        />
        <div
          className="footer-mist"
          style={{ left: '6%', top: '42%', width: '46%', height: '90px', opacity: 0.55, animationDuration: '18s' }}
        />
        <div
          className="footer-mist"
          style={{ left: '48%', top: '52%', width: '38%', height: '70px', opacity: 0.45, animationDuration: '14s', animationDelay: '-6s' }}
        />
        <div
          className="footer-mist"
          style={{ left: '26%', top: '34%', width: '30%', height: '60px', opacity: 0.35, animationDuration: '22s', animationDelay: '-11s' }}
        />

        <ForegroundSvg />

        {/* Giant wordmark, Auria-style: anchored to the bottom and cut off */}
        <div className="absolute inset-x-0 bottom-0 flex justify-center">
          <span className="footer-wordmark font-heading font-extrabold">Karenane</span>
        </div>
      </div>

      {/* Fade into the page background at the seam with the content row */}
      <div
        className="absolute inset-x-0 top-0 z-30 h-24"
        style={{ background: 'linear-gradient(to bottom, var(--background), transparent)' }}
      />

      {/* Creatures fly outside the zoom so their paths stay steady */}
      <div className="footer-butterfly absolute z-40" style={{ left: '-60px', top: '34%' }}>
        <div className="footer-butterfly-bob">
          <ButterflySvg />
        </div>
      </div>
      <div className="footer-bird absolute z-40" style={{ left: '-80px', top: '16%' }}>
        <BirdSvg />
      </div>
    </div>
  )
}
