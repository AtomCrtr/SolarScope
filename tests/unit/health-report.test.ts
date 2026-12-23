import { describe, expect, it } from 'vitest'
import { unhealthySources } from '../../scripts/health-report.mjs'

describe('weekly health report', () => {
  it('names every source that is down, even when the endpoint answers 200', () => {
    expect(unhealthySources({ status: 'degraded', sources: { flares: false, apod: true, gemini: false } })).toEqual(['flares', 'gemini'])
  })

  it('accepts a fully healthy answer', () => {
    expect(unhealthySources({ status: 'ok', sources: { flares: true, apod: true } })).toEqual([])
  })

  it('does not take an unreadable answer for good health', () => {
    expect(unhealthySources({ status: 'down' })).toEqual(['health'])
    expect(unhealthySources(null)).toEqual(['health'])
  })
})
