import { afterEach, describe, expect, it, vi } from 'vitest'
import { getSolarFlares } from '../../src/lib/data/space-data'

afterEach(() => vi.unstubAllGlobals())

describe('solar flares', () => {
  it('reads DONKI at its address since September 30, 2026', async () => {
    // The former api.nasa.gov/DONKI address answers 404, like the real service.
    vi.stubGlobal('fetch', async (input: URL | string) => {
      const url = new URL(input)
      return url.origin + url.pathname === 'https://ccmc.gsfc.nasa.gov/DONKI-API/get/FLR'
        ? Response.json([{ beginTime: '2026-12-03T05:02Z', peakTime: '2026-12-03T05:20Z', endTime: null, classType: 'M1.0', sourceLocation: 'N10E20' }])
        : new Response('Not Found', { status: 404 })
    })

    expect(await getSolarFlares()).toMatchObject([{ classType: 'M1.0', peakTime: '2026-12-03T05:20Z', sourceLocation: 'N10E20' }])
  })
})
