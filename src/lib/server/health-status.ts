export type ServiceHealthSources = {
  exoplanets: boolean
  asteroids: boolean
  crew: boolean
  launches: boolean
  issPosition: boolean
  solarWind: boolean
  xray: boolean
  flares: boolean
  apod: boolean
  gemini: boolean
}

const MINIMUM_HEALTHY_SCIENTIFIC_SOURCES = 5

export function summarizeServiceHealth(sources: ServiceHealthSources) {
  const allAvailable = Object.values(sources).every(Boolean)
  const healthyScientificSources = Object.entries(sources).filter(([name, available]) => name !== 'gemini' && available).length
  const operational = healthyScientificSources >= MINIMUM_HEALTHY_SCIENTIFIC_SOURCES

  return {
    status: allAvailable ? 'ok' as const : 'degraded' as const,
    httpStatus: operational ? 200 as const : 503 as const,
    healthyScientificSources,
  }
}
