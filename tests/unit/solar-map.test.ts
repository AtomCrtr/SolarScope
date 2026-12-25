import { describe, expect, it } from 'vitest'
import { heliocentricLongitude, labelBox, overlapArea, placeLabels } from '../../src/lib/astronomy/solar-map'
import { ALL_PLANETS_MAP, INNER_PLANETS_MAP, mapPlanets, PHONE_FONT } from '../../src/lib/astronomy/solar-map-layout'

const months = Array.from({ length: 60 }, (_, i) => new Date(Date.UTC(2026, i, 1)))

describe('Solar System map', () => {
  it('puts the Earth opposite the March equinox Sun', () => {
    // Seen from the Earth the Sun is at 0° on the equinox, so the Earth is at 180° seen from the Sun.
    expect(Math.abs(heliocentricLongitude('earth', new Date('2026-03-20T14:46:00Z')) - 180)).toBeLessThan(0.1)
  })

  for (const [name, map] of [['all planets', ALL_PLANETS_MAP], ['inner planets', INNER_PLANETS_MAP]] as const) {
    it(`keeps every planet and its name readable inside the "${name}" map`, () => {
      for (const locale of ['fr', 'en'] as const) for (const date of months) {
        const planets = mapPlanets(map, date, locale)
        const font = PHONE_FONT[map.id]
        const labels = placeLabels(planets, map.size, font, map.sunRadius)
        const boxes = labels.map((label, i) => labelBox(label, planets[i].label, font))
        const when = `${locale} ${date.toISOString()}`
        for (const p of planets) {
          expect(p.x - p.r, when).toBeGreaterThan(0)
          expect(p.x + p.r, when).toBeLessThan(map.size)
          expect(p.y - p.r, when).toBeGreaterThan(0)
          expect(p.y + p.r, when).toBeLessThan(map.size)
        }
        boxes.forEach((box, i) => {
          expect(Math.min(box.left, box.top), when).toBeGreaterThanOrEqual(0)
          expect(Math.max(box.right, box.bottom), when).toBeLessThanOrEqual(map.size)
          boxes.slice(i + 1).forEach(other => expect(overlapArea(box, other), `${when} ${planets[i].label}`).toBeLessThan(12))
        })
      }
    })
  }

  it('shows the eight planets on the full map', () => {
    expect(mapPlanets(ALL_PLANETS_MAP, months[0], 'fr').map(p => p.id)).toEqual(['mercury', 'venus', 'earth', 'mars', 'jupiter', 'saturn', 'uranus', 'neptune'])
  })
})
