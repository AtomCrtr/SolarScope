import { useSyncExternalStore } from 'react'
import { readStorage, removeStorage, writeStorage } from './safe-storage'

/** Age group chosen on the homepage: « kids » is 6–11, « teens » is 12+. */
export const AUDIENCE_STORAGE_KEY = 'solarscope-audience-v1'
const STORAGE_KEY = 'solarscope-reading-level-v1'
const EVENT = 'solarscope-reading-level-change'

export type ReadingLevel = 'junior' | 'full'

// Keeps the button working for the current visit when the browser refuses storage.
let unsavedChoice: ReadingLevel | null = null

/** A version chosen inside a lesson wins; otherwise lessons follow the age chosen on the homepage. */
export function resolveReadingLevel(choice: string | null, audience: string | null): ReadingLevel {
  if (choice === 'junior' || choice === 'full') return choice
  return audience === 'kids' ? 'junior' : 'full'
}

function snapshot(): ReadingLevel {
  return resolveReadingLevel(unsavedChoice ?? readStorage(STORAGE_KEY), readStorage(AUDIENCE_STORAGE_KEY))
}

function subscribe(onChange: () => void) {
  window.addEventListener(EVENT, onChange)
  window.addEventListener('storage', onChange)
  return () => {
    window.removeEventListener(EVENT, onChange)
    window.removeEventListener('storage', onChange)
  }
}

/** « full » while prerendering or hydrating, then the level that applies on this device. */
export function useReadingLevel(): ReadingLevel {
  return useSyncExternalStore<ReadingLevel>(subscribe, snapshot, () => 'full')
}

/** `null` goes back to the age chosen on the homepage. */
export function setReadingLevel(level: ReadingLevel | null) {
  unsavedChoice = null
  if (level === null) removeStorage(STORAGE_KEY)
  else if (!writeStorage(STORAGE_KEY, level)) unsavedChoice = level
  window.dispatchEvent(new Event(EVENT))
}
