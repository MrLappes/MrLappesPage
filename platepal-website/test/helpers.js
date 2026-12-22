import { readdirSync, readFileSync, statSync } from 'node:fs'
import { join } from 'node:path'
import { appLinks } from '../src/config/appLinks.js'

// Paths of the source files (test files excluded) whose text matches `pattern`.
export function grepSources(pattern, dir = 'src') {
  const hits = []
  const walk = (d) => {
    for (const name of readdirSync(d)) {
      const p = join(d, name)
      if (statSync(p).isDirectory()) walk(p)
      else if (!/\.test\.js$/.test(name) && pattern.test(readFileSync(p, 'utf8'))) hits.push(p)
    }
  }
  walk(dir)
  return hits
}

function merge(target, patch) {
  const saved = {}
  for (const [k, v] of Object.entries(patch)) {
    saved[k] = target[k]
    if (v && typeof v === 'object' && !Array.isArray(v)) {
      target[k] = { ...target[k] }
      saved[k] = { target, key: k, old: saved[k] }
      Object.assign(target[k], v)
    } else target[k] = v
  }
  return saved
}

// Overlays `appLinks` (deep for nested objects) for one call, then restores it.
export function withConfig(patch, fn) {
  const snapshot = structuredClone(appLinks)
  merge(appLinks, patch)
  try {
    return fn()
  } finally {
    for (const k of Object.keys(appLinks)) delete appLinks[k]
    Object.assign(appLinks, snapshot)
  }
}
