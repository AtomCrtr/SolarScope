import { Body, Ecliptic, HelioVector } from 'astronomy-engine'

const BODIES: Record<string, Body> = {
  mercury: Body.Mercury,
  venus: Body.Venus,
  earth: Body.Earth,
  mars: Body.Mars,
  jupiter: Body.Jupiter,
  saturn: Body.Saturn,
  uranus: Body.Uranus,
  neptune: Body.Neptune,
}

/** Direction of a planet seen from the Sun on a given date, in degrees along the ecliptic. */
export function heliocentricLongitude(planetId: string, date: Date): number {
  return Ecliptic(HelioVector(BODIES[planetId], date)).elon
}

export interface MapPlanet { id: string; label: string; x: number; y: number; r: number }
export interface MapLabel { id: string; x: number; y: number }
interface Box { left: number; right: number; top: number; bottom: number }

const CHARACTER_WIDTH = 0.6

export function labelBox(label: { x: number; y: number }, text: string, fontSize: number): Box {
  const half = (text.length * CHARACTER_WIDTH * fontSize) / 2
  return { left: label.x - half, right: label.x + half, top: label.y - fontSize / 2, bottom: label.y + fontSize / 2 }
}

export function overlapArea(a: Box, b: Box): number {
  return Math.max(0, Math.min(a.right, b.right) - Math.max(a.left, b.left)) * Math.max(0, Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top))
}

/**
 * Finds a free place for each planet name: planets move every day, so a fixed
 * position would sooner or later put a name on top of another planet.
 */
export function placeLabels(planets: MapPlanet[], size: number, fontSize: number, sunRadius: number): MapLabel[] {
  const around = (x: number, y: number, r: number): Box => ({ left: x - r, right: x + r, top: y - r, bottom: y + r })
  const obstacles = [around(size / 2, size / 2, sunRadius), ...planets.map(p => around(p.x, p.y, p.r))]
  return planets.map(planet => {
    const halfWidth = (planet.label.length * CHARACTER_WIDTH * fontSize) / 2
    const dx = planet.r + 5 + halfWidth
    const dy = planet.r + 3 + fontSize / 2
    const near = [[0, -dy], [0, dy], [dx, 0], [-dx, 0]]
    const between = [-0.75, -0.5, -0.25, 0.25, 0.5, 0.75].flatMap(k => [[k * dx, -dy], [k * dx, dy], [dx, k * dy], [-dx, k * dy]])
    const options = [...near, ...between, [dx, -dy], [-dx, -dy], [dx, dy], [-dx, dy]]
    let best = { x: planet.x, y: planet.y - dy, cost: Infinity }
    for (const [ox, oy] of options) {
      const spot = { x: planet.x + ox, y: planet.y + oy }
      const box = labelBox(spot, planet.label, fontSize)
      const inside = overlapArea(box, { left: 4, top: 4, right: size - 4, bottom: size - 4 })
      const outside = (box.right - box.left) * (box.bottom - box.top) - inside
      const cost = outside * 4 + obstacles.reduce((sum, obstacle) => sum + overlapArea(box, obstacle), 0)
      if (cost < best.cost - 0.01) best = { ...spot, cost }
    }
    obstacles.push(labelBox(best, planet.label, fontSize))
    return { id: planet.id, x: best.x, y: best.y }
  })
}
