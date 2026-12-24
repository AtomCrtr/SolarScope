import { describe, expect, it } from 'vitest'
import { summarizeServiceHealth, type ServiceHealthSources } from '../../src/lib/server/health-status'

const allSources: ServiceHealthSources = {
  exoplanets: true,
  asteroids: true,
  crew: true,
  launches: true,
  issPosition: true,
  solarWind: true,
  xray: true,
  flares: true,
  apod: true,
}

describe('service health summary', () => {
  it('keeps the application operational when one source is down', () => {
    expect(summarizeServiceHealth({ ...allSources, crew: false })).toMatchObject({
      status: 'degraded',
      httpStatus: 200,
      healthyScientificSources: 8,
    })
  })

  it('returns an outage status when fewer than five scientific sources respond', () => {
    expect(summarizeServiceHealth({
      ...allSources,
      exoplanets: false,
      asteroids: false,
      crew: false,
      launches: false,
      issPosition: false,
    })).toMatchObject({
      status: 'degraded',
      httpStatus: 503,
      healthyScientificSources: 4,
    })
  })

  it('is degraded when solar flares or the picture of the day are down', () => {
    expect(summarizeServiceHealth({ ...allSources, flares: false })).toMatchObject({ status: 'degraded', httpStatus: 200 })
    expect(summarizeServiceHealth({ ...allSources, apod: false })).toMatchObject({ status: 'degraded', httpStatus: 200 })
  })

  it('reports full health when every scientific source responds', () => {
    expect(summarizeServiceHealth(allSources)).toMatchObject({ status: 'ok', httpStatus: 200 })
  })
})
