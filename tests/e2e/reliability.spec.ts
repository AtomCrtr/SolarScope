import { expect, test } from '@playwright/test'

test('an unavailable flare source is never presented as a quiet Sun', async ({ page }) => {
  await page.route('**/api/solar-flares', route => route.fulfill({ status: 503, json: [] }))
  await page.goto('/soleil', { waitUntil: 'domcontentloaded' })
  await expect(page.getByText(/Liste des éruptions temporairement indisponible/)).toBeVisible()
  await expect(page.getByText(/période calme/)).toHaveCount(0)
})

test('an empty flare list from a working source is a quiet period', async ({ page }) => {
  await page.route('**/api/solar-flares', route => route.fulfill({ json: [] }))
  await page.goto('/soleil', { waitUntil: 'domcontentloaded' })
  await expect(page.getByText(/période calme/)).toBeVisible()
})

test('pages opened from a link stay readable offline', async ({ page, context }, testInfo) => {
  test.skip(testInfo.project.name !== 'desktop', 'One browser is enough for the service worker')
  await page.goto('/sources', { waitUntil: 'load' })
  const cachedPages = () => page.evaluate(async () => {
    const requests = await Promise.all((await caches.keys()).map(async key => (await caches.open(key)).keys()))
    return requests.flat().map(request => new URL(request.url).pathname)
  })
  await expect.poll(cachedPages, { timeout: 15_000 }).toContain('/sources')
  await page.locator('.site-footer').getByRole('link', { name: 'Quiz spatial' }).click()
  await expect(page).toHaveURL(/\/quiz$/)
  await expect.poll(cachedPages, { timeout: 15_000 }).toContain('/quiz')
  await page.waitForLoadState('networkidle')

  await context.setOffline(true)
  for (const [route, title] of [['/quiz', 'Le coin des curieux'], ['/sources', 'Comment savons-nous cela ?']] as const) {
    await page.goto(route, { waitUntil: 'load' })
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(title)
    // The stylesheet must be available too, not only the text.
    expect(await page.evaluate(() => [...document.styleSheets].reduce((total, sheet) => total + sheet.cssRules.length, 0))).toBeGreaterThan(100)
  }
  await page.goto('/mars', { waitUntil: 'load' })
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(/interrompue/)
})

test('the age chosen on the homepage sets the reading level of every lesson', async ({ page }) => {
  await page.goto('/', { waitUntil: 'load' })
  const kids = page.getByRole('button', { name: '6–11 ans', exact: true })
  await kids.click()
  await expect.poll(() => page.evaluate(() => localStorage.getItem('solarscope-audience-v1'))).toBe('kids')

  await page.goto('/mars', { waitUntil: 'domcontentloaded' })
  await expect(page.locator('.kids-takeaways li')).toHaveCount(2)

  // The choice made inside a lesson follows the child to the next one.
  await page.getByRole('button', { name: 'Version complète' }).click()
  await expect(page.locator('.kids-takeaways li')).toHaveCount(3)
  await page.goto('/iss', { waitUntil: 'domcontentloaded' })
  await expect(page.getByRole('button', { name: 'Mode 6–8 ans' })).toBeVisible()
  await expect(page.locator('.kids-takeaways li')).toHaveCount(3)
})

test('the simple version keeps a step open when the useful words were open', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.addInitScript(() => {
    localStorage.setItem('solarscope-audience-v1', 'kids')
    localStorage.setItem('solarscope:guide:mars:section', 'words')
  })
  await page.goto('/mars', { waitUntil: 'domcontentloaded' })
  await expect(page.locator('.kids-takeaways li')).toHaveCount(2)
  await expect(page.locator('[data-guide-section="remember"]')).toBeVisible()
})

test('every column of the flare table can be reached on a phone', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.route('**/api/solar-flares', route => route.fulfill({ json: [
    { beginTime: '2026-12-03T05:03Z', peakTime: '2026-12-03T05:20Z', endTime: '2026-12-03T05:28Z', classType: 'M1.0', sourceLocation: 'S10E90' },
  ] }))
  await page.goto('/soleil', { waitUntil: 'domcontentloaded' })
  const table = page.getByRole('region', { name: 'Tableau des éruptions solaires' })
  // « hidden » can be scrolled by a script but not by a reader.
  await expect(table).toHaveCSS('overflow-x', 'auto')
  const hiddenPart = await table.evaluate(element => {
    element.scrollLeft = element.scrollWidth
    const lastCell = element.querySelector('tbody td:last-child')!
    return lastCell.getBoundingClientRect().right - element.getBoundingClientRect().right
  })
  expect(hiddenPart).toBeLessThanOrEqual(1)
})
