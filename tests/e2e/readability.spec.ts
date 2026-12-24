import { expect, test } from '@playwright/test'

const lessonRoutes = ['/soleil', '/planetes', '/mars', '/asteroides', '/meteorites', '/iss', '/missions', '/jwst', '/exoplanetes', '/actualites', '/ciel', '/quiz', '/photo-du-jour', '/solarbot']

for (const route of [...lessonRoutes, '/sources']) {
  test(`${route} has no text below 12 px`, async ({ page }) => {
    await page.goto(route, { waitUntil: 'domcontentloaded' })
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
    const smallTexts = await page.evaluate(() => {
      const found: string[] = []
      const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT)
      while (walker.nextNode()) {
        const text = walker.currentNode.textContent?.trim()
        const element = walker.currentNode.parentElement
        // SVG labels use drawing units, not CSS pixels.
        if (!text || !element || element.closest('svg, script, style, noscript')) continue
        if (parseFloat(getComputedStyle(element).fontSize) < 12) found.push(text.slice(0, 40))
      }
      return found
    })
    expect(smallTexts).toEqual([])
  })
}

test('lessons start close to the page title on a phone', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/missions', { waitUntil: 'domcontentloaded' })
  const subtitle = (await page.locator('.page-subtitle').boundingBox())!
  const lesson = (await page.locator('.kids-guide').boundingBox())!
  expect(lesson.y - (subtitle.y + subtitle.height)).toBeLessThanOrEqual(64)
})

test('page titles fit beside their patch on the smallest phones', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 640 })
  for (const route of [...lessonRoutes, '/passeport', '/parents-enseignants', '/sources', '/confidentialite']) {
    await page.goto(route, { waitUntil: 'domcontentloaded' })
    const title = page.getByRole('heading', { level: 1 })
    await expect(title).toBeVisible()
    await expect(page.locator('.mission-patch').first()).toBeVisible()
    const overflow = await title.evaluate(element => element.scrollWidth - element.clientWidth)
    expect(overflow, route).toBeLessThanOrEqual(1)
    const widths = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)
    expect(widths, route).toBeLessThanOrEqual(1)
  }
})

test('the navigation bar keeps every control on screen at any width', async ({ page }) => {
  for (const route of ['/soleil', '/en/soleil']) {
    for (const width of [320, 390, 768, 820, 1024, 1280]) {
      await page.setViewportSize({ width, height: 800 })
      await page.goto(route, { waitUntil: 'domcontentloaded' })
      const actions = (await page.locator('.site-navbar-actions').boundingBox())!
      expect(actions.x + actions.width, `${route} at ${width} px`).toBeLessThanOrEqual(width)
    }
  }
})

test('a finished mission shows its patch in colour in the passport', async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem('solarscope-passport-v1', JSON.stringify({ visited: {}, completed: { mars: '2026-12-01T10:00:00.000Z' } })))
  await page.goto('/passeport', { waitUntil: 'domcontentloaded' })
  await expect(page.locator('.passport-tile.is-stamped [data-patch="mars"]')).toHaveCSS('filter', 'none')
  await expect(page.locator('.passport-tile.is-new [data-patch="soleil"]')).toHaveCSS('filter', 'grayscale(1)')
})

test('SolarBot shows only its round button on a lesson', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 })
  await page.goto('/missions', { waitUntil: 'domcontentloaded' })
  await expect(page.locator('.kids-guide')).toBeVisible()
  await expect(page.locator('.solarbot-toggle')).toBeVisible()
  await expect(page.locator('.solarbot-launcher > *')).toHaveCount(1)
})

test('Artemis III is presented as a mission to come', async ({ page }) => {
  await page.goto('/missions', { waitUntil: 'domcontentloaded' })
  await page.getByRole('button', { name: 'À venir', exact: true }).click()
  const mission = page.locator('.card').filter({ has: page.getByRole('heading', { name: 'Artemis III', exact: true }) })
  await expect(mission).toContainText('2027')
  await expect(mission).toContainText('À venir')
  await expect(page.getByRole('heading', { name: 'Artemis II', exact: true })).toHaveCount(0)
})
