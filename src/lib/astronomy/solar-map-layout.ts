import type { SiteLocale } from '@/lib/i18n/paths'
import { heliocentricLongitude, type MapPlanet } from './solar-map'

export const MAP_PLANETS = [
  { id: 'mercury', fr: 'Mercure', en: 'Mercury', symbol: '☿', color: '#b4bfcf', au: 0.387, r: 6 },
  { id: 'venus', fr: 'Vénus', en: 'Venus', symbol: '♀', color: '#fbbf24', au: 0.723, r: 9 },
  { id: 'earth', fr: 'Terre', en: 'Earth', symbol: '🌍', color: '#60a5fa', au: 1, r: 9 },
  { id: 'mars', fr: 'Mars', en: 'Mars', symbol: '♂', color: '#f87171', au: 1.524, r: 7 },
  { id: 'jupiter', fr: 'Jupiter', en: 'Jupiter', symbol: '♃', color: '#fb923c', au: 5.203, r: 15 },
  { id: 'saturn', fr: 'Saturne', en: 'Saturn', symbol: '♄', color: '#facc15', au: 9.537, r: 12 },
  { id: 'uranus', fr: 'Uranus', en: 'Uranus', symbol: '♅', color: '#67e8f9', au: 19.19, r: 10 },
  { id: 'neptune', fr: 'Neptune', en: 'Neptune', symbol: '♆', color: '#a5b4fc', au: 30.07, r: 10 },
] as const

export interface OrbitMapLayout { id: 'all' | 'inner'; size: number; sunRadius: number; orbits: { id: string; radius: number }[] }

/** Orbits evenly spaced: to scale, Neptune would push the first four planets into the Sun. */
export const ALL_PLANETS_MAP: OrbitMapLayout = {
  id: 'all', size: 680, sunRadius: 22,
  orbits: MAP_PLANETS.map((p, i) => ({ id: p.id, radius: 54 + i * 36 })),
}

/** The four planets close to the Sun, with their distances to scale. */
export const INNER_PLANETS_MAP: OrbitMapLayout = {
  id: 'inner', size: 400, sunRadius: 12,
  orbits: MAP_PLANETS.slice(0, 4).map(p => ({ id: p.id, radius: p.au * 114 })),
}

/** Largest name size, in map units: used on phones (see .solar-map-name). */
export const PHONE_FONT = { all: 26, inner: 16 }

export function mapPlanets(map: OrbitMapLayout, date: Date, locale: SiteLocale): (MapPlanet & { color: string })[] {
  return map.orbits.map(({ id, radius }) => {
    const planet = MAP_PLANETS.find(p => p.id === id)!
    const angle = (heliocentricLongitude(id, date) * Math.PI) / 180
    return { id, label: planet[locale], color: planet.color, r: planet.r, x: map.size / 2 + radius * Math.cos(angle), y: map.size / 2 - radius * Math.sin(angle) }
  })
}
