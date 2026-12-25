import { describe, expect, it } from 'vitest'
import { distanceKm, massLabel, METEORITES, meteoriteStory, nearestMeteorites } from '../../src/lib/content/meteorite-catalogue'

const find = (name: string) => METEORITES.find(meteorite => meteorite.en === name)!

describe('meteorite catalogue', () => {
  it('holds plausible, unique entries', () => {
    expect(METEORITES.length).toBeGreaterThan(150)
    expect(new Set(METEORITES.map(m => m.en)).size).toBe(METEORITES.length)
    for (const m of METEORITES) {
      expect(Math.abs(m.lat), m.en).toBeLessThanOrEqual(90)
      expect(Math.abs(m.lon), m.en).toBeLessThanOrEqual(180)
      expect(m.lat === 0 && m.lon === 0, m.en).toBe(false)
      if (m.year !== null) expect(m.year <= 2026 && m.year >= 1400, m.en).toBe(true)
      if (m.massG !== null) expect(m.massG, m.en).toBeGreaterThan(0)
      expect(`${m.fr} ${m.en}`, m.en).not.toMatch(/m[ée]t[ée]orite/i)
    }
  })

  it('puts well-known meteorites in the right place', () => {
    // Positions the previous hand-made list had wrong by 230 to 400 km.
    expect(distanceKm(find('Zagami').lat, find('Zagami').lon, 11.73, 7.08)).toBeLessThan(10)
    expect(distanceKm(find('Karoonda').lat, find('Karoonda').lon, -35.1, 139.92)).toBeLessThan(10)
    expect(find('Hoba')).toMatchObject({ family: 'iron', massG: 60_000_000 })
    expect(find('Peekskill').family).toBe('stone')
  })

  it('finds the closest meteorites to Strasbourg', () => {
    const near = nearestMeteorites(48.6, 7.8, 3)
    expect(near[0].en).toBe('Ensisheim')
    expect(near[0].km).toBeLessThan(100)
    expect(near[1].km).toBeGreaterThanOrEqual(near[0].km)
    expect(Math.round(distanceKm(48.8566, 2.3522, 51.5074, -0.1278))).toBe(344)
  })

  it('only tells what the sources say', () => {
    expect(meteoriteStory(find('Orgueil'), 'fr')).toBe('Vue en train de tomber en 1864')
    expect(meteoriteStory({ ...find('Hoba'), fell: null, year: null }, 'fr')).toBe('Année inconnue')
    expect(massLabel(60_000_000, 'fr')).toBe('60 tonnes')
    expect(massLabel(720, 'en')).toBe('720 g')
  })
})
