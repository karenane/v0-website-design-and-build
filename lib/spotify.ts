// ── Spotify playlist → "On repeat" tracks ──────────────────────────────────
// Pulls the first N tracks of the public playlist so the home page card stays
// in sync with whatever is actually on rotation. Uses the Client Credentials
// flow (no user login needed for public playlists).
//
// Set SPOTIFY_CLIENT_ID + SPOTIFY_CLIENT_SECRET in .env.local (and Vercel) to
// go live. Without them — or if Spotify is unreachable — it falls back to the
// hand-picked list below, so the page never breaks.

export type Track = { title: string; artist: string }

// The playlist behind the "Listen on Spotify" CTA in components/outside-work.tsx
export const PLAYLIST_ID = '2ksIAJXgu1QE83omoBjDPb'

// Shown until Spotify credentials are configured (or as a safety net on error).
export const FALLBACK_TRACKS: Track[] = [
  { title: 'Commas', artist: 'Ayra Starr' },
  { title: 'La La', artist: 'Davido, CKay' },
  { title: 'Stamina', artist: 'Tiwa Savage, Ayra Starr' },
  { title: 'Kolomental', artist: 'Victony' },
]

async function getAccessToken(): Promise<string | null> {
  const id = process.env.SPOTIFY_CLIENT_ID
  const secret = process.env.SPOTIFY_CLIENT_SECRET
  if (!id || !secret) return null

  try {
    const res = await fetch('https://accounts.spotify.com/api/token', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
        Authorization: `Basic ${Buffer.from(`${id}:${secret}`).toString('base64')}`,
      },
      body: 'grant_type=client_credentials',
      // Token lives ~1h; re-use it for 50 min to avoid a round-trip per request.
      next: { revalidate: 3000 },
    })
    if (!res.ok) return null
    const data = (await res.json()) as { access_token?: string }
    return data.access_token ?? null
  } catch {
    return null
  }
}

/**
 * First `limit` tracks of the playlist, newest order as stored on Spotify.
 * Always resolves — returns the fallback list if anything goes wrong.
 */
export async function getPlaylistTracks(limit = 4): Promise<Track[]> {
  try {
    const token = await getAccessToken()
    if (!token) return FALLBACK_TRACKS.slice(0, limit)

    const res = await fetch(
      `https://api.spotify.com/v1/playlists/${PLAYLIST_ID}/tracks` +
        `?limit=${limit}&fields=${encodeURIComponent('items(track(name,artists(name)))')}`,
      {
        headers: { Authorization: `Bearer ${token}` },
        // Re-check the playlist hourly so edits show up without a redeploy.
        next: { revalidate: 3600 },
      },
    )
    if (!res.ok) return FALLBACK_TRACKS.slice(0, limit)

    const data = (await res.json()) as {
      items?: { track?: { name?: string; artists?: { name?: string }[] } }[]
    }

    const tracks: Track[] = (data.items ?? [])
      .map((item) => item.track)
      .filter((t): t is { name: string; artists?: { name?: string }[] } => Boolean(t?.name))
      .map((t) => ({
        title: t.name,
        artist: (t.artists ?? []).map((a) => a.name).filter(Boolean).join(', '),
      }))

    return tracks.length ? tracks : FALLBACK_TRACKS.slice(0, limit)
  } catch {
    return FALLBACK_TRACKS.slice(0, limit)
  }
}
