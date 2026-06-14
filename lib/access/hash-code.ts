/**
 * Salted hashing for Tarié case-study access codes.
 *
 * This runs SERVER-SIDE only (the validate API route and the generator script).
 * The browser posts the raw code over HTTPS; the server hashes it here with the
 * secret salt from `process.env.ACCESS_CODE_SALT` and compares against the
 * committed hashes in `access-hashes.ts`. The salt never reaches the client.
 *
 * Uses Web Crypto (`crypto.subtle`), which is available in the Node.js runtime
 * (globalThis.crypto) as well as the browser.
 *
 * ⚠️ KEEP IN SYNC with `scripts/generate-access-codes.mjs` — the canonicalize
 * rules, the salt separator (":") and the SHA-256 algorithm must match exactly
 * or generated hashes won't validate.
 */

/**
 * Normalise user input to the canonical form that was hashed at generation
 * time. Uppercases and strips everything that isn't A–Z/0–9, so
 * "abcd-efgh-jkmn", "ABCD EFGH JKMN" and "abcdefghjkmn" all match.
 */
export function canonicalizeCode(raw: string): string {
  return raw.toUpperCase().replace(/[^A-Z0-9]/g, '')
}

/** Salted SHA-256 of a code, returned as lowercase hex. Matches Node's `createHash('sha256')`. */
export async function hashCode(raw: string, salt: string): Promise<string> {
  if (typeof crypto === 'undefined' || !crypto.subtle) {
    // crypto.subtle requires a secure context (https or localhost).
    throw new Error('Web Crypto unavailable — access codes require a secure context (https).')
  }
  const data = new TextEncoder().encode(`${salt}:${canonicalizeCode(raw)}`)
  const digest = await crypto.subtle.digest('SHA-256', data)
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('')
}
