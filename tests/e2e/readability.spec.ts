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

test('the SolarBot invitation never covers a lesson', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 })
  await page.goto('/missions', { waitUntil: 'domcontentloaded' })
  await expect(page.locator('.kids-guide')).toBeVisible()
  await expect(page.locator('.solarbot-toggle')).toBeVisible()
  await expect(page.locator('.solarbot-tip')).toBeHidden()
})

test('Artemis III is presented as a mission to come', async ({ page }) => {
  await page.goto('/missions', { waitUntil: 'domcontentloaded' })
  await page.getByRole('button', { name: 'À venir', exact: true }).click()
  const mission = page.locator('.card').filter({ has: page.getByRole('heading', { name: 'Artemis III', exact: true }) })
  await expect(mission).toContainText('2027')
  await expect(mission).toContainText('À venir')
  await expect(page.getByRole('heading', { name: 'Artemis II', exact: true })).toHaveCount(0)
})
