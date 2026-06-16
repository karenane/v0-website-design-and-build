#!/usr/bin/env node
// Guard against the "Turbopack watches your whole home folder and freezes the Mac" bug.
//
// Background: `next dev` (Turbopack, Next 16) watches the inferred *workspace root*.
// If a lockfile (package-lock.json / pnpm-lock.yaml / yarn.lock / bun.lockb) exists
// in any directory ABOVE this project, Next infers that ancestor as the root and
// Turbopack tries to watch the entire tree under it. When that ancestor is your home
// folder (~), it watches ~27 GB incl. ~/Library and the Mac freezes / force-reboots.
//
// The only legitimate lockfile is the one INSIDE this project. A lockfile in an
// ancestor directory is a stray (usually created by accidentally running npm/pnpm/
// yarn from your home folder). This script runs automatically before `npm run dev`
// (wired as the "predev" script) and clears the stray so the freeze can't recur.

import fs from "node:fs"
import path from "node:path"
import os from "node:os"
import { fileURLToPath } from "node:url"

const LOCKFILES = ["package-lock.json", "pnpm-lock.yaml", "yarn.lock", "bun.lockb"]

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..")
const home = os.homedir()

// Collect every ancestor directory of the project, up to the filesystem root.
const ancestors = []
let dir = path.dirname(projectRoot)
while (true) {
  ancestors.push(dir)
  const parent = path.dirname(dir)
  if (parent === dir) break
  dir = parent
}

let found = 0
for (const ancestor of ancestors) {
  for (const name of LOCKFILES) {
    const file = path.join(ancestor, name)
    if (!fs.existsSync(file)) continue
    found++

    if (ancestor === home) {
      // Always safe to remove: you never have a real Node project at the root of ~.
      try {
        fs.unlinkSync(file)
        console.warn(
          `\n⚠  Removed stray lockfile: ${file}\n` +
            `   It makes Turbopack treat your HOME folder as the workspace root and\n` +
            `   watch ~everything under it (incl. ~/Library) — which freezes the Mac.\n` +
            `   It's usually created by accidentally running npm/pnpm/yarn from ~.\n`
        )
      } catch (err) {
        console.warn(`\n⚠  Found stray lockfile ${file} but could not remove it: ${err.message}`)
        console.warn(`   Delete it manually:  rm "${file}"\n`)
      }
    } else {
      // Any other ancestor: warn loudly but don't auto-delete (could be a real project).
      console.warn(
        `\n⚠  Stray lockfile above this project: ${file}\n` +
          `   Turbopack will treat ${ancestor} as the workspace root and watch the whole\n` +
          `   tree under it, which can freeze your machine. If that directory is not a\n` +
          `   real project, delete the file:  rm "${file}"\n`
      )
    }
  }
}

if (found === 0) {
  console.log("✓ No stray lockfiles above the project — Turbopack workspace root is clean.")
}
