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
  await expect(page.locator('.page-subtitle')).toBeVisible()
  await expect(page.locator('.kids-guide')).toBeVisible()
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

test('the navigation bar still fits in a wide font, before the site font arrives', async ({ page }) => {
  await page.route(/\.woff2/, route => route.abort())
  for (const width of [320, 390, 1024, 1100, 1200]) {
    await page.setViewportSize({ width, height: 800 })
    await page.goto('/soleil', { waitUntil: 'domcontentloaded' })
    await page.addStyleTag({ content: '.site-navbar-surface * { font-family: "DejaVu Sans", Verdana, sans-serif !important; }' })
    const actions = (await page.locator('.site-navbar-actions').boundingBox())!
    expect(actions.x + actions.width, `${width} px`).toBeLessThanOrEqual(width)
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

test('SolarBot stays in the header and never covers the page', async ({ page }) => {
  test.setTimeout(60_000)
  for (const width of [820, 1024, 1280]) {
    await page.setViewportSize({ width, height: 700 })
    await page.goto('/missions', { waitUntil: 'domcontentloaded' })
    const button = page.getByRole('button', { name: 'Ouvrir SolarBot' })
    const header = (await page.locator('.site-navbar-surface').boundingBox())!
    const box = (await button.boundingBox())!
    expect(box.y + box.height, `${width} px`).toBeLessThanOrEqual(header.y + header.height)
    const panel = page.getByRole('dialog', { name: 'Discussion avec SolarBot' })
    await expect(async () => {
      if (!(await panel.isVisible())) await button.click({ timeout: 2000 })
      await expect(panel).toBeVisible({ timeout: 2000 })
    }).toPass()
    const dialog = (await page.getByRole('dialog', { name: 'Discussion avec SolarBot' }).boundingBox())!
    expect(dialog.x, `${width} px`).toBeGreaterThanOrEqual(0)
    expect(dialog.x + dialog.width, `${width} px`).toBeLessThanOrEqual(width)
    expect(dialog.y + dialog.height, `${width} px`).toBeLessThanOrEqual(700)
    // A click elsewhere closes it.
    await page.mouse.click(8, 600)
    await expect(page.getByRole('dialog', { name: 'Discussion avec SolarBot' })).toHaveCount(0)
  }
})

test('the meteorite search works on the device, without sending the position', async ({ page, context }) => {
  test.setTimeout(60_000)
  await context.grantPermissions(['geolocation'])
  await context.setGeolocation({ latitude: 48.58, longitude: 7.75 })
  const sent: string[] = []
  page.on('request', request => { if (/48[.,]5|7[.,]75|lat=/.test(request.url() + (request.postData() ?? ''))) sent.push(request.url()) })
  await page.goto('/meteorites', { waitUntil: 'domcontentloaded' })
  const results = page.locator('.meteorite-near-results')
  await expect(async () => {
    if (!(await results.isVisible())) await page.getByRole('button', { name: 'Chercher autour de moi' }).click({ timeout: 2000 })
    await expect(results).toBeVisible({ timeout: 2000 })
  }).toPass()
  await expect(results.locator('li').first()).toContainText('Ensisheim')
  expect(sent).toEqual([])
})

test('the Solar System map shows the eight planets with readable names', async ({ page }) => {
  await page.goto('/planetes', { waitUntil: 'domcontentloaded' })
  const map = page.locator('[data-map="all"]')
  await expect(async () => {
    await page.mouse.wheel(0, 600)
    await expect(map).toBeVisible({ timeout: 500 })
  }).toPass({ timeout: 20_000 })
  await expect(map.locator('.solar-map-planet')).toHaveCount(8)
  const names = await map.evaluate(svg => {
    const frame = svg.getBoundingClientRect()
    const scale = frame.width / 680
    return [...svg.querySelectorAll('.solar-map-name')].map(name => {
      const box = name.getBoundingClientRect()
      return { name: name.textContent, size: parseFloat(getComputedStyle(name).fontSize) * scale, inside: box.left >= frame.left - 1 && box.right <= frame.right + 1 && box.top >= frame.top - 1 && box.bottom <= frame.bottom + 1 }
    })
  })
  expect(names).toHaveLength(8)
  for (const name of names) {
    expect(name.inside, String(name.name)).toBe(true)
    expect(name.size, String(name.name)).toBeGreaterThanOrEqual(10.5)
  }
})

test('Artemis III is presented as a mission to come', async ({ page }) => {
  await page.goto('/missions', { waitUntil: 'domcontentloaded' })
  await page.getByRole('button', { name: 'À venir', exact: true }).click()
  const mission = page.locator('.card').filter({ has: page.getByRole('heading', { name: 'Artemis III', exact: true }) })
  await expect(mission).toContainText('2027')
  await expect(mission).toContainText('À venir')
  await expect(page.getByRole('heading', { name: 'Artemis II', exact: true })).toHaveCount(0)
})
