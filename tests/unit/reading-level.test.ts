import { describe, expect, it } from 'vitest'
import { resolveReadingLevel } from '../../src/lib/client/reading-level'

describe('reading level of the lessons', () => {
  it('stays on the full version until someone chooses', () => {
    expect(resolveReadingLevel(null, null)).toBe('full')
  })

  it('follows the age chosen on the homepage', () => {
    expect(resolveReadingLevel(null, 'kids')).toBe('junior')
    expect(resolveReadingLevel(null, 'teens')).toBe('full')
  })

  it('prefers the version chosen inside a lesson', () => {
    expect(resolveReadingLevel('full', 'kids')).toBe('full')
    expect(resolveReadingLevel('junior', 'teens')).toBe('junior')
  })
})
