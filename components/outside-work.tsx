import { Music, Music2, Play } from 'lucide-react'

export function OutsideWork() {
  return (
    <section className="border-t border-border bg-background py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-6 lg:px-10">
        <p className="text-xs font-medium uppercase tracking-[0.22em] text-muted-foreground">
          Outside of work
        </p>
        <h2 className="mt-4 max-w-2xl text-balance font-heading text-3xl font-bold tracking-tight text-foreground md:text-4xl">
          Fun facts about me.
        </h2>

        <div className="mt-12 grid auto-rows-[210px] grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-flow-dense lg:grid-cols-3">
          {/* Music — largest */}
          <div className="group relative flex flex-col rounded-[20px] border border-border bg-card p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg sm:col-span-2 sm:row-span-2">
            <div className="flex items-center gap-2 text-muted-foreground">
              <Music className="size-4" />
              <p className="font-mono text-xs uppercase tracking-wider">
                Music, playlists &amp; discovery
              </p>
            </div>

            <div className="mt-6 flex flex-1 flex-col justify-between gap-6">
              {/* Favorite album */}
              <div className="flex items-center gap-4">
                <img
                  src="https://upload.wikimedia.org/wikipedia/en/0/0f/Dua_Lipa_-_Radical_Optimism.png"
                  alt="Album cover of Radical Optimism by Dua Lipa"
                  className="size-20 shrink-0 rounded-xl border border-border object-cover shadow-sm"
                  loading="lazy"
                />
                <div>
                  <p className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
                    On repeat
                  </p>
                  <p className="mt-1 font-heading text-base font-bold leading-snug tracking-tight text-foreground">
                    Radical Optimism
                  </p>
                  <p className="text-sm text-muted-foreground">Dua Lipa</p>
                </div>
              </div>

              {/* Favorite song — mini player row */}
              <div className="flex items-center gap-3 rounded-xl border border-border bg-secondary/50 p-3">
                <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-foreground text-background">
                  <Music2 className="size-4" />
                </span>
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-foreground">
                    I&apos;m A Honey Getting Money
                  </p>
                  <p className="truncate text-xs text-muted-foreground">
                    Ethereal Melodies
                  </p>
                </div>
              </div>

              {/* Playlist pill */}
              <a
                href="https://open.spotify.com/playlist/2ksIAJXgu1QE83omoBjDPb?si=956d56a36d624d8b"
                target="_blank"
                rel="noreferrer"
                className="inline-flex w-fit items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
              >
                <Play className="size-4 fill-current" />
                Nigerian Bangers
              </a>
            </div>
          </div>

          {/* Walking — tall image */}
          <div className="group relative row-span-2 overflow-hidden rounded-[20px] border border-border shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
            <img
              src="/images/walking.png"
              alt="A person walking alone down a city street at golden hour"
              className="absolute inset-0 size-full object-cover transition-transform duration-500 group-hover:scale-105"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-6">
              <p className="text-pretty font-heading text-lg font-bold leading-snug tracking-tight text-white">
                Taking a walk is therapeutic. IYKYK.
              </p>
            </div>
          </div>

          {/* Tennis — bold typographic */}
          <div className="group flex flex-col justify-between rounded-[20px] border border-border bg-foreground p-6 text-background shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
            <p className="font-mono text-xs uppercase tracking-wider text-background/60">
              On court
            </p>
            <p className="text-balance font-heading text-3xl font-bold leading-[1.05] tracking-tight">
              I play tennis.
            </p>
          </div>

          {/* Currently reading */}
          <div className="group flex items-center gap-4 rounded-[20px] border border-border bg-card p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
            <img
              src="https://covers.openlibrary.org/b/title/Sky+Full+of+Elephants-L.jpg"
              alt="Book cover of A Sky Full of Elephants by Cebo Campbell"
              className="h-28 w-20 shrink-0 rounded-lg border border-border object-cover shadow-sm"
              loading="lazy"
            />
            <div>
              <p className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                Current read
              </p>
              <p className="mt-2 text-pretty font-heading text-base font-bold leading-snug tracking-tight text-foreground">
                A Sky Full of Elephants
              </p>
              <p className="text-sm text-muted-foreground">Cebo Campbell</p>
            </div>
          </div>

          {/* Dream puppy — tall image */}
          <div className="group relative row-span-2 overflow-hidden rounded-[20px] border border-border shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
            <img
              src="/images/maltipoo.png"
              alt="A fluffy white maltipoo puppy"
              className="absolute inset-0 size-full object-cover transition-transform duration-500 group-hover:scale-105"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-6">
              <p className="font-heading text-lg font-bold leading-snug tracking-tight text-white">
                My future dog
              </p>
              <p className="mt-1 text-sm text-white/80">
                A maltipoo. Obviously.
              </p>
            </div>
          </div>

          {/* Currently watching — wide dark card */}
          <div className="group relative flex items-center gap-5 overflow-hidden rounded-[20px] border border-border bg-[#0d0b0a] p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg sm:col-span-2">
            <div className="pointer-events-none absolute -left-10 top-1/2 size-56 -translate-y-1/2 rounded-full bg-sky-500/20 blur-3xl" />
            <img
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-fGmh8boFzAoZA23OVER4SzISCmQbo2.png"
              alt="Poster for The Fragrant Flower Blooms with Dignity"
              className="relative h-36 w-24 shrink-0 rounded-lg border border-white/10 object-cover shadow-lg"
              loading="lazy"
            />
            <div className="relative">
              <p className="font-mono text-[11px] uppercase tracking-wider text-white/50">
                Currently binging
              </p>
              <p className="mt-2 text-pretty font-heading text-xl font-bold leading-snug tracking-tight text-white">
                The Fragrant Flower Blooms with Dignity
              </p>
              <p className="mt-2 text-sm text-white/60">
                Cozy, slow, and quietly beautiful.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
