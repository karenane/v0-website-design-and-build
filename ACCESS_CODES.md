# Tarié case-study access codes + admin dashboard

The Tarié case study (`/work/tarie`) is gated behind time-limited access codes,
**validated server-side**. An admin dashboard at `/admin/codes` lets you watch
usage and revoke / extend codes without touching any files.

- **20 standard codes** → valid for **5 hours** after first use
- **10 extended codes** → valid for **12 hours** after first use

Each code resets once its window expires, so the same code can be reused for a
fresh window later (unless you revoke it).

## How validation works now

1. The browser POSTs the typed code to `/api/access/validate`.
2. The server hashes it with the secret salt (`ACCESS_CODE_SALT`, never shipped
   to the browser), looks it up against the committed hashes, records the use in
   the datastore, and sets an httpOnly signed session cookie.
3. `/api/access/session` re-checks the store on load + tab focus, so an admin
   **Revoke** or **Extend** reaches the visitor automatically.

> **Still a soft gate for _content secrecy_.** The gated markup ships in the page
> bundle, so a determined visitor could read it without a code. What's now solid:
> codes can't be reversed from source (the salt is server-only), and usage /
> revocation / expiry are tracked server-side. To make the _content_ private too,
> it would need to be fetched from the server only after validation — flag it and
> I'll add that.

## Files

| File | Committed? | Contents |
| --- | --- | --- |
| `lib/access/access-hashes.ts` | ✅ yes | Salted SHA-256 hashes + a salt **fingerprint** (not the salt). Safe to push. |
| `lib/access/hash-code.ts` | ✅ yes | Shared hashing helper (server + generator). |
| `lib/access/server.ts` | ✅ yes | Server-only: salt resolution, tiers, signed cookies, admin check. |
| `lib/access/store.ts` | ✅ yes | Server-only: Redis (ioredis, TCP) / in-memory store + masked-code loader. |
| `components/tarie-access-gate.tsx` | ✅ yes | The lockdown overlay + session/expiry logic. |
| `components/admin-dashboard.tsx` | ✅ yes | The `/admin/codes` UI. |
| `app/api/access/*`, `app/api/admin/*` | ✅ yes | Validate / session / admin routes. |
| `app/admin/codes/page.tsx` | ✅ yes | Admin page shell (noindex). |
| `scripts/generate-access-codes.mjs` | ✅ yes | The generator / rotator. |
| `.env.local.example` | ✅ yes | Documented env template (no values). |
| `.env.local` | 🚫 **no — git-ignored** | Your real secrets (salt, admin password, Redis creds). |
| `access-codes.private.json` | 🚫 **no — git-ignored** | The raw codes + salt for you to distribute. **Never commit.** |

Confirm the secrets stay ignored at any time:

```bash
git check-ignore .env.local access-codes.private.json   # prints both filenames
```

## Environment variables

Set these in **`.env.local`** (local) and in **Vercel → Settings → Environment
Variables** (Production + Preview). See `.env.local.example` for the template.

| Var | Required? | What it's for |
| --- | --- | --- |
| `ACCESS_CODE_SALT` | **Required** | Secret salt the codes were hashed with. Without it the gate fails closed (nobody can unlock). |
| `ADMIN_PASSWORD` | **Required for admin** | Password for `/admin/codes`. Keep it strong and **different from any access code**. |
| `karenane_REDIS_URL` | Recommended | Redis connection string (`redis://`/`rediss://`) — durable, shared store. Vercel's "Redis" integration injects it. |
| `ACCESS_SESSION_SECRET` | Optional | Dedicated cookie-signing secret. Defaults to `ACCESS_CODE_SALT`. |

> The current `ACCESS_CODE_SALT` value lives in your **`.env.local`** (and in
> `access-codes.private.json` under `"salt"`). It is deliberately **not** written
> into any committed file. Copy it from there into Vercel.

### Datastore (Redis)

Without Redis, the store falls back to an **in-memory** map: it resets on restart
and isn't shared across serverless instances, so on Vercel usage/revocation won't
persist (the dashboard shows an amber warning). To make it durable:

1. Vercel → your project → **Storage → Marketplace → Redis** (any provider that
   gives a Redis connection string works).
2. Linking via Vercel auto-injects a `karenane_REDIS_URL` (a `redis://`/`rediss://` TCP
   connection string). The store uses **ioredis** (a TCP client) and also accepts
   `KV_URL`, or any `*_URL` whose value is a `redis://`/`rediss://` string. For
   local dev, copy the connection string into `.env.local` as `karenane_REDIS_URL`.
3. Redeploy. The dashboard badge flips from **In-memory** to **Redis**.

> The current store client is **ioredis**, not `@upstash/redis`. The Upstash REST
> client only speaks to an `https://…upstash.io` REST endpoint and **cannot** use
> a `redis://` TCP URL — which is why a plain connection string needs the TCP client.

## ⚠️ Rollout order (important — don't break the live gate)

Because the salt now lives only in the environment, deploying the new code
**without** `ACCESS_CODE_SALT` set would make the gate fail closed.

1. In Vercel, add `ACCESS_CODE_SALT` (the value from your `.env.local`) and
   `ADMIN_PASSWORD` — **before** you push.
2. (Recommended) Add `karenane_REDIS_URL` too (durable store).
3. Then commit + push. Commit `lib/access/access-hashes.ts`; **never** commit
   `.env.local` or `access-codes.private.json`.

## The admin dashboard — `/admin/codes`

Not linked anywhere and `noindex`. Open it directly, enter `ADMIN_PASSWORD`, and
you get:

- **Summary stats:** Total · Active · Used · Unused · Revoked.
- **Per-code table:** masked code (first 8 chars; hash-prefix in production where
  the raw codes aren't available), type, status (active / expired / unused /
  revoked), last used, time remaining.
- **Actions:** **Revoke** (and Restore), **+5h**, **+12h**. Changes persist to the
  datastore instantly — no redeploy.

Sign-in is an httpOnly cookie valid 8 hours; the password is never stored in the
browser.

## Generating / rotating codes

```bash
npm run gen:codes        # or: node scripts/generate-access-codes.mjs
```

This rotates everything: a **new salt + new codes**. It rewrites
`lib/access/access-hashes.ts` (commit it), `access-codes.private.json` (keep
private), updates `ACCESS_CODE_SALT` in `.env.local`, and prints the 30 codes plus
the new salt.

> ⚠️ **After rotating**, update `ACCESS_CODE_SALT` in **Vercel** to the new value
> and redeploy, or the new codes won't validate in production. All previously
> distributed codes (and live sessions) stop working.

## What commits, what doesn't

- ✅ Commit: everything under `lib/access/` (hashes + fingerprint, no salt), the
  API routes, components, the generator, `.env.local.example`.
- 🚫 Never commit: `.env.local` (salt, admin password, Redis creds) and
  `access-codes.private.json` (raw codes). Both are git-ignored.
