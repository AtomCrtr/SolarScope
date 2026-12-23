import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

async function probe() {
  vi.resetModules()
  const { checkGeminiAvailability } = await import('@/lib/server/gemini-health')
  return checkGeminiAvailability()
}

describe('Gemini availability', () => {
  let warn: ReturnType<typeof vi.spyOn>

  beforeEach(() => {
    warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
    vi.stubEnv('GEMINI_API_KEY', 'secret-test-key')
    vi.stubEnv('GEMINI_MODEL', 'some-model')
  })

  afterEach(() => {
    vi.unstubAllEnvs()
    vi.unstubAllGlobals()
    vi.restoreAllMocks()
  })

  it('says when the key is missing', async () => {
    vi.stubEnv('GEMINI_API_KEY', '')
    expect(await probe()).toBe(false)
    expect(warn).toHaveBeenCalledWith(expect.stringContaining('GEMINI_API_KEY is missing'))
  })

  it('logs the refusal and the model, never the key', async () => {
    vi.stubGlobal('fetch', vi.fn(async () => Response.json({ error: { status: 'NOT_FOUND', message: 'key secret-test-key' } }, { status: 404 })))
    expect(await probe()).toBe(false)
    const logged = warn.mock.calls.flat().join(' ')
    expect(logged).toContain('HTTP 404')
    expect(logged).toContain('NOT_FOUND')
    expect(logged).toContain('some-model')
    expect(logged).not.toContain('secret-test-key')
  })

  it('stays silent when Gemini answers', async () => {
    vi.stubGlobal('fetch', vi.fn(async () => Response.json({ candidates: [] })))
    expect(await probe()).toBe(true)
    expect(warn).not.toHaveBeenCalled()
  })
})
