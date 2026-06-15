import { Music } from 'lucide-react'

/** Official Spotify glyph (single-colour, inherits currentColor). */
function SpotifyIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.42 1.56-.299.421-1.02.599-1.559.3z" />
    </svg>
  )
}

const PLAYLIST_URL =
  'https://open.spotify.com/playlist/2ksIAJXgu1QE83omoBjDPb?si=956d56a36d624d8b'

// A few of the bangers on heavy rotation (from the playlist).
const tracks: { title: string; artist: string }[] = [
  { title: 'Commas', artist: 'Ayra Starr' },
  { title: 'La La', artist: 'Davido, CKay' },
  { title: 'Stamina', artist: 'Tiwa Savage, Ayra Starr' },
  { title: 'Kolomental', artist: 'Victony' },
]

export function OutsideWork() {
  return (
    <section className="border-t border-border bg-background py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6 lg:px-10">
        <p className="text-xs font-medium uppercase tracking-[0.22em] text-highlight">
          Outside of work
        </p>
        <h2 className="mt-4 max-w-2xl text-balance font-heading text-3xl font-bold tracking-tight text-foreground md:text-4xl">
          Fun facts about me.
        </h2>

        {/* Compact 3×3 bento: 3 tall cards on top, 3 short cards below — fits one view. */}
        <div className="mt-12 grid auto-rows-[196px] grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-flow-dense lg:grid-cols-3">
          {/* Music — Spotify playlist (tall, single column) */}
          <div className="group relative row-span-2 flex flex-col rounded-[20px] border border-border bg-card p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-muted-foreground">
                <Music className="size-3.5" />
                <p className="font-mono text-[10px] font-bold uppercase tracking-wider">
                  Music &amp; discovery
                </p>
              </div>
              <SpotifyIcon className="size-6 text-[#1DB954]" />
            </div>

            <div className="mt-4">
              <p className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                On repeat
              </p>
              <p className="mt-0.5 font-heading text-lg font-bold leading-snug tracking-tight text-foreground">
                Nigerian Bangers
              </p>
            </div>

            {/* Track list */}
            <ul className="mt-3 flex flex-1 flex-col justify-center gap-0.5">
              {tracks.map((track, i) => (
                <li
                  key={track.title}
                  className="flex items-center gap-2.5 rounded-lg px-1.5 py-1.5 transition-colors hover:bg-secondary/60"
                >
                  <span className="w-3 shrink-0 text-center font-mono text-[11px] text-muted-foreground/70">
                    {i + 1}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold leading-tight text-foreground">
                      {track.title}
                    </p>
                    <p className="truncate text-xs text-muted-foreground">
                      {track.artist}
                    </p>
                  </div>
                </li>
              ))}
            </ul>

            {/* CTA — listen on Spotify */}
            <a
              href={PLAYLIST_URL}
              target="_blank"
              rel="noreferrer"
              className="mt-3 inline-flex w-fit items-center gap-2 rounded-full bg-[#1DB954] px-4 py-2 text-sm font-semibold text-white shadow-sm transition-transform duration-300 hover:scale-[1.03]"
            >
              <SpotifyIcon className="size-4" />
              Listen on Spotify
            </a>
          </div>

          {/* Walking — tall image */}
          <ImageCard
            src="/images/walking.png"
            alt="A waterfront promenade lined with palm trees at sunset, city skyline in the distance"
            tall
            title="Taking a walk is therapeutic. IYKYK."
          />

          {/* Dream puppy — tall image */}
          <ImageCard
            src="/images/maltipoo.png"
            alt="A fluffy white maltipoo puppy"
            tall
            eyebrow="Future dog"
            title="A maltipoo. Obviously."
          />

          {/* Tennis — image */}
          <ImageCard
            src="/images/Tennis.jpg"
            alt="A tennis player's shadow on a sunlit court, racket and ball mid-rally"
            eyebrow="On court"
            title="I play tennis."
          />

          {/* Currently reading — image with text on top */}
          <ImageCard
            src="/images/book-sky-full-of-elephants.jpg"
            alt="Book cover of Sky Full of Elephants by Cebo Campbell"
            eyebrow="Current read"
            title="A Sky Full of Elephants"
            subtitle="Cebo Campbell"
            objectPosition="object-center"
          />

          {/* Currently binging — image with text on top */}
          <ImageCard
            src="/images/fragrant-flower.png"
            alt="Poster for The Fragrant Flower Blooms with Dignity"
            eyebrow="Currently binging"
            title="The Fragrant Flower Blooms with Dignity"
            objectPosition="object-center"
          />
        </div>
      </div>
    </section>
  )
}

/* ── Shared image card — photo with text overlaid on top ─────────────────────
 * Used for walking, tennis, dog, current read, and currently binging so they
 * all share one style. `tall` makes it span two grid rows. */
function ImageCard({
  src,
  alt,
  title,
  subtitle,
  eyebrow,
  tall = false,
  objectPosition = 'object-cover',
}: {
  src: string
  alt: string
  title: string
  subtitle?: string
  eyebrow?: string
  tall?: boolean
  objectPosition?: string
}) {
  return (
    <div
      className={`group relative overflow-hidden rounded-[20px] border border-border shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg ${
        tall ? 'row-span-2' : ''
      }`}
    >
      <img
        src={src}
        alt={alt}
        className={`absolute inset-0 size-full object-cover ${objectPosition} transition-transform duration-500 group-hover:scale-105`}
        loading="lazy"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 p-5">
        {eyebrow && (
          <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-white/70">
            {eyebrow}
          </p>
        )}
        <p
          className={`text-pretty font-heading font-bold leading-snug tracking-tight text-white ${
            eyebrow ? 'mt-1' : ''
          } ${tall ? 'text-lg' : 'text-base'}`}
        >
          {title}
        </p>
        {subtitle && <p className="mt-0.5 text-sm text-white/80">{subtitle}</p>}
      </div>
    </div>
  )
}
