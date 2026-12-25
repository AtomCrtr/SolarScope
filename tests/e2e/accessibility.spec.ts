import AxeBuilder from '@axe-core/playwright'
import { expect, test, type Page } from '@playwright/test'
import { MISSION_CHECKS } from '../../src/lib/content/mission-checks'

const learningRoutes = [
  '/soleil',
  '/planetes',
  '/mars',
  '/asteroides',
  '/meteorites',
  '/iss',
  '/missions',
  '/jwst',
  '/ciel',
  '/photo-du-jour',
  '/exoplanetes',
  '/actualites',
  '/quiz',
  '/solarbot',
]

const englishRoutes = ['/en', '/en/soleil', '/en/planetes', '/en/ciel', '/en/quiz', '/en/passeport', '/en/sources']
const routes = ['/', ...learningRoutes, '/passeport', '/parents-enseignants', '/sources', '/confidentialite', ...englishRoutes]
const metricRoutes = ['/soleil', '/mars', '/asteroides', '/meteorites', '/iss', '/missions', '/jwst']

async function gotoSettled(page: Page, route: string) {
  await page.goto(route, { waitUntil: 'load' })
  await page.waitForLoadState('networkidle', { timeout: 5_000 }).catch(() => {})
  await page.evaluate(() => document.fonts.ready)
  await page.waitForTimeout(250)
}

for (const route of routes) {
  test(`${route} has no serious automated accessibility violation`, async ({ page }) => {
    await gotoSettled(page, route)
    const results = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
      .analyze()

    expect(results.violations.filter(violation => ['serious', 'critical'].includes(violation.impact ?? ''))).toEqual([])
  })
}

test('every learning route starts with the child-friendly guide', async ({ page }) => {
  for (const route of learningRoutes) {
    await page.goto(route, { waitUntil: 'domcontentloaded' })
    const guide = page.locator('[data-learning-guide]')
    await expect(guide, `${route} should expose its learning guide`).toBeVisible()
    await expect(guide.locator('.kids-listen-button')).toBeVisible()
    await expect(guide.locator('.kids-takeaways li')).toHaveCount(3)
    await expect(guide.locator('[data-quick-mission] li')).toHaveCount(3)
  }
})

test('the planet explorer offers a short accessible interaction and a comparison', async ({ page }) => {
  await page.goto('/planetes', { waitUntil: 'domcontentloaded' })
  const explorer = page.locator('[data-planet-explorer]')
  await expect(explorer).toBeVisible()
  await expect(explorer.locator('.planet-explorer-selector button')).toHaveCount(8)

  await explorer.getByRole('button', { name: 'Jupiter' }).click()
  await expect(explorer.getByText('Jupiter', { exact: true }).first()).toBeVisible()
  await explorer.getByRole('button', { name: /Comparer avec la Terre/ }).click()
  await expect(explorer.getByText('Jupiter comparée à la Terre')).toBeVisible()
  await explorer.getByRole('button', { name: 'Jupiter', exact: true }).last().click()
  await expect(explorer.getByText('Bravo !')).toBeVisible()
})

test('the planet explorer stays inside a phone viewport', async ({ page }) => {
  await page.setViewportSize({ width: 393, height: 851 })
  await page.goto('/planetes', { waitUntil: 'domcontentloaded' })
  const widths = await page.evaluate(() => ({ client: document.documentElement.clientWidth, scroll: document.documentElement.scrollWidth }))
  expect(widths.scroll).toBeLessThanOrEqual(widths.client + 1)
})

test('the Mars mission exposes a short rover journey and keeps its gallery dialog keyboard-friendly', async ({ page }) => {
  const diagnostics: string[] = []
  page.on('console', message => {
    if (message.type() === 'error' || message.type() === 'warning') diagnostics.push(`console ${message.type()}: ${message.text()}`)
  })
  page.on('requestfailed', request => diagnostics.push(`request failed: ${request.url()} (${request.failure()?.errorText ?? 'unknown error'})`))
  page.on('response', response => {
    if (/\/(?:models|draco)\//.test(response.url())) {
      diagnostics.push(`response ${response.status()}: ${response.url()}`)
    }
  })
  await page.goto('/mars', { waitUntil: 'domcontentloaded' })
  const mission = page.locator('[data-mars-mission]')
  await expect(mission).toBeVisible()
  await expect(mission.locator('.mars-mission-steps > li')).toHaveCount(3)
  await mission.getByRole('button', { name: /Perseverance/ }).click()
  await expect(mission.getByText('Chercher des traces d’une ancienne vie microbienne')).toBeVisible()
  try {
    await expect(page.getByText('Chargement modèle 3D…')).toBeHidden({ timeout: 15_000 })
  } catch (error) {
    console.error(`Mars 3D diagnostics:\n${diagnostics.join('\n')}`)
    throw error
  }
  await expect(page.getByRole('img', { name: /modèle interactif.*Perseverance/i })).toBeVisible()
  await mission.getByRole('button', { name: 'Ouvrir l’indice' }).click()
  await expect(mission.getByText('Perseverance explore d’anciens paysages')).toBeVisible()

  const galleryButton = page.getByRole('button', { name: /Agrandir/ }).first()
  await galleryButton.click()
  const dialog = page.getByRole('dialog')
  await expect(dialog).toBeVisible()
  await page.keyboard.press('Escape')
  await expect(dialog).toBeHidden()
  await expect(galleryButton).toBeFocused()
})

test('the homepage does not overflow on a 320 px viewport', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 700 })
  await page.goto('/', { waitUntil: 'domcontentloaded' })
  const widths = await page.evaluate(() => ({ client: document.documentElement.clientWidth, scroll: document.documentElement.scrollWidth }))
  expect(widths.scroll).toBeLessThanOrEqual(widths.client + 1)
})

test('the homepage keeps its learning paths visible in a short desktop viewport', async ({ page }) => {
  await page.setViewportSize({ width: 1580, height: 850 })
  await gotoSettled(page, '/')

  const notebookLocator = page.locator('.home-featured-notebook')
  const missionActionLocator = page.locator('.home-featured-action')
  const routesLocator = page.locator('.home-routes-section')
  const firstPathLocator = page.locator('.home-path-card').first()
  await expect(notebookLocator).toBeVisible()
  await expect(missionActionLocator).toBeVisible()
  await expect(routesLocator).toBeVisible()
  await expect(firstPathLocator).toBeVisible()

  const notebook = await notebookLocator.boundingBox()
  const missionAction = await missionActionLocator.boundingBox()
  const routes = await routesLocator.boundingBox()
  const firstPath = await firstPathLocator.boundingBox()

  expect(notebook).not.toBeNull()
  expect(missionAction).not.toBeNull()
  expect(routes).not.toBeNull()
  expect(firstPath).not.toBeNull()
  if (notebook && missionAction && routes && firstPath) {
    expect(missionAction.y + missionAction.height).toBeLessThan(notebook.y + notebook.height - 24)
    expect(routes.y).toBeGreaterThanOrEqual(notebook.y + notebook.height - 1)
    expect(firstPath.y).toBeLessThan(850)
  }
})

test('the mobile learning guide keeps its summary visible and resumes the last opened step', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.addInitScript(() => {
    // Only on the first visit: the script also runs on reload and must not undo the child's choice.
    if (!localStorage.getItem('solarscope:guide:mars:section')) localStorage.setItem('solarscope:guide:mars:section', 'challenge')
  })
  await page.goto('/mars', { waitUntil: 'domcontentloaded' })

  const guide = page.locator('[data-learning-guide="mars"]')
  await expect(guide.locator('.kids-guide-summary')).toBeVisible()
  await expect(guide.locator('[data-guide-toc]')).toBeVisible()
  await expect(guide.locator('[data-guide-section="challenge"]')).toBeVisible()
  await expect(guide.locator('[data-guide-section="remember"]')).toBeHidden()

  await guide.getByRole('button', { name: /À retenir/ }).click()
  await expect(guide.locator('[data-guide-section="remember"]')).toBeVisible()
  await page.reload({ waitUntil: 'domcontentloaded' })
  await expect(page.locator('[data-learning-guide="mars"] [data-guide-section="remember"]')).toBeVisible()
})

test('the broken light theme cannot be restored from old browser storage', async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem('solarscope-theme', 'light'))
  await gotoSettled(page, '/')
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark')
  await expect(page.getByTitle(/mode clair|mode sombre/i)).toHaveCount(0)
})

test('the sky journey uses an accessible external map instead of a broken iframe', async ({ page }) => {
  await gotoSettled(page, '/ciel')
  await expect(page.locator('iframe')).toHaveCount(0)
  const mapLink = page.getByRole('link', { name: /Ouvrir la carte dans Stellarium/ })
  await expect(mapLink).toBeVisible()
  await expect(mapLink).toHaveAttribute('target', '_blank')
})

test('footer links expose child-friendly touch targets on a phone', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 700 })
  await gotoSettled(page, '/sources')
  const heights = await page.locator('.site-footer a').evaluateAll(links => links.map(link => link.getBoundingClientRect().height))
  expect(Math.min(...heights)).toBeGreaterThanOrEqual(44)
})

test('metric values and labels keep a readable visual gap', async ({ page }) => {
  for (const route of metricRoutes) {
    await gotoSettled(page, route)
    const grid = page.locator('.metric-grid').first()
    await grid.scrollIntoViewIfNeeded()
    await expect(grid, `${route} should expose the shared metric grid`).toBeVisible()

    const measurements = await grid.locator('.metric-card').evaluateAll(cards => cards.map(card => {
      const value = card.querySelector('.metric-value')?.getBoundingClientRect()
      const label = card.querySelector('.metric-label')?.getBoundingClientRect()
      const bounds = card.getBoundingClientRect()
      return value && label ? {
        gap: Math.max(label.top - value.bottom, value.top - label.bottom),
        valueLeft: value.left,
        valueRight: value.right,
        cardLeft: bounds.left,
        cardRight: bounds.right,
      } : null
    }))

    expect(measurements.length, route).toBeGreaterThan(0)
    for (const measurement of measurements) {
      expect(measurement, route).not.toBeNull()
      if (!measurement) continue
      expect(measurement.gap, `${route}: gap between value and label`).toBeGreaterThanOrEqual(6)
      expect(measurement.valueLeft, `${route}: value starts inside its card`).toBeGreaterThanOrEqual(measurement.cardLeft - 1)
      expect(measurement.valueRight, `${route}: value ends inside its card`).toBeLessThanOrEqual(measurement.cardRight + 1)
    }
  }
})

test('the JWST KPI grid keeps two balanced rows on desktop', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== 'desktop', 'The responsive balance is verified once at desktop width')
  await page.setViewportSize({ width: 1280, height: 900 })
  await page.goto('/jwst', { waitUntil: 'domcontentloaded' })

  const cards = page.locator('.metric-grid-block .metric-card')
  await expect(cards).toHaveCount(8)
  await cards.first().scrollIntoViewIfNeeded()
  const rowCounts = await cards.evaluateAll(elements => {
    const rows = new Map<number, number>()
    for (const element of elements) {
      const rowTop = Math.round(element.getBoundingClientRect().top)
      rows.set(rowTop, (rows.get(rowTop) ?? 0) + 1)
    }
    return [...rows.values()]
  })

  expect(rowCounts).toEqual([4, 4])
})

test('Mars and meteorite dashboards keep balanced cards without empty panel gaps', async ({ page }) => {
  await gotoSettled(page, '/mars')
  const marsCards = page.locator('.mars-metrics .metric-card')
  await marsCards.first().scrollIntoViewIfNeeded()
  await expect(marsCards).toHaveCount(8)
  const marsHeights = await marsCards.evaluateAll(cards => cards.map(card => card.getBoundingClientRect().height))
  expect(Math.max(...marsHeights) - Math.min(...marsHeights)).toBeLessThanOrEqual(1)

  await gotoSettled(page, '/meteorites')
  const meteoriteCards = page.locator('.meteorite-metrics .metric-card')
  await meteoriteCards.first().scrollIntoViewIfNeeded()
  await expect(meteoriteCards).toHaveCount(4)
  const meteoriteHeights = await meteoriteCards.evaluateAll(cards => cards.map(card => card.getBoundingClientRect().height))
  expect(Math.max(...meteoriteHeights) - Math.min(...meteoriteHeights)).toBeLessThanOrEqual(1)

  const familiesTitle = page.locator('#meteorite-families-title')
  await familiesTitle.scrollIntoViewIfNeeded()
  const titleBounds = (await familiesTitle.boundingBox())!
  const typesBounds = (await page.locator('.meteorite-type-grid').boundingBox())!
  expect(typesBounds.y - (titleBounds.y + titleBounds.height)).toBeLessThanOrEqual(24)
})

test('the mission action remains inside the notebook at common viewport sizes', async ({ page }) => {
  test.setTimeout(60_000)
  for (const viewport of [
    { width: 320, height: 700 },
    { width: 768, height: 900 },
    { width: 1366, height: 768 },
    { width: 1920, height: 1080 },
  ]) {
    await page.setViewportSize(viewport)
    await gotoSettled(page, '/')
    const notebookLocator = page.locator('.home-featured-notebook')
    const actionLocator = page.locator('.home-featured-action')
    await expect(notebookLocator).toBeVisible()
    await expect(actionLocator).toBeVisible()
    const notebook = await notebookLocator.boundingBox()
    const action = await actionLocator.boundingBox()
    expect(notebook, `${viewport.width}x${viewport.height}`).not.toBeNull()
    expect(action, `${viewport.width}x${viewport.height}`).not.toBeNull()
    if (notebook && action) {
      expect(action.x).toBeGreaterThanOrEqual(notebook.x)
      expect(action.y).toBeGreaterThanOrEqual(notebook.y)
      expect(action.x + action.width).toBeLessThanOrEqual(notebook.x + notebook.width)
      expect(action.y + action.height).toBeLessThanOrEqual(notebook.y + notebook.height)
    }
  }
})

test('English pages live under /en with their own address and language', async ({ page }) => {
  await page.goto('/en', { waitUntil: 'domcontentloaded' })
  await expect(page.locator('html')).toHaveAttribute('lang', 'en')
  await expect(page.locator('.home-category').filter({ hasText: 'Solar System' })).toBeVisible()
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', /\/en$/)

  await page.goto('/en/planetes', { waitUntil: 'domcontentloaded' })
  await expect(page.getByRole('heading', { name: 'Why are the eight planets so different?' })).toBeVisible()
  await expect(page.locator('.locale-switcher a[hreflang="fr"]').first()).toHaveAttribute('href', '/planetes')

  await page.goto('/en/soleil', { waitUntil: 'domcontentloaded' })
  await expect(page.getByRole('heading', { name: 'Why is the Sun so important?' })).toBeVisible()
  await expect(page.locator('html')).toHaveAttribute('lang', 'en')

  await page.goto('/soleil', { waitUntil: 'domcontentloaded' })
  await expect(page.locator('html')).toHaveAttribute('lang', 'fr')
  await expect(page.locator('.locale-switcher a[hreflang="en"]').first()).toHaveAttribute('href', '/en/soleil')
})

test('SolarBot answers on the device, with its official sources', async ({ page }) => {
  await page.goto('/solarbot', { waitUntil: 'networkidle' })
  const question = 'Pourquoi les étoiles brillent-elles zorglub ?'
  const leaks: string[] = []
  page.on('request', request => {
    if (request.method() !== 'GET' || decodeURIComponent(request.url()).includes('zorglub')) leaks.push(request.url())
  })
  await page.getByRole('textbox', { name: 'Question pour SolarBot' }).fill(question)
  await page.getByRole('button', { name: 'Envoyer la question' }).click()

  await expect(page.getByText('fusion nucléaire', { exact: true })).toBeVisible()
  const source = page.getByRole('link', { name: /NASA Science — Stars/ })
  await expect(source).toHaveAttribute('href', 'https://science.nasa.gov/universe/stars/')
  await page.waitForTimeout(500)
  expect(leaks).toEqual([])
})

test('SolarBot admits what it does not know and lists every question it can answer', async ({ page }) => {
  await page.goto('/solarbot', { waitUntil: 'domcontentloaded' })
  await page.getByRole('textbox', { name: 'Question pour SolarBot' }).fill('Quelle est la capitale de la France ?')
  await page.getByRole('button', { name: 'Envoyer la question' }).click()
  await expect(page.getByText('pas de réponse préparée', { exact: true })).toBeVisible()

  await page.getByText(/^Voir toutes les questions/).click()
  const list = page.locator('.solarbot-all-questions')
  await list.getByRole('button', { name: 'C’est quoi, un trou noir ?' }).click()
  await list.getByRole('button', { name: 'Pourquoi le ciel est-il bleu ?' }).click()
  // The start of a long answer must be on screen, not only its end.
  await expect(page.getByText(/La lumière du Soleil paraît blanche/)).toBeInViewport()
  await expect(page.getByText('bleu est dispersé', { exact: true })).toBeInViewport()
})

test('SolarBot stories say what is true and what is made up', async ({ page }) => {
  await page.goto('/solarbot', { waitUntil: 'domcontentloaded' })
  await page.getByRole('button', { name: 'Histoires', exact: true }).click()
  await expect(page.getByText('Histoire vraie', { exact: true })).toBeVisible()
  await page.getByRole('button', { name: 'Rencontre extraterrestre' }).click()
  await expect(page.getByText('Histoire inventée', { exact: true })).toBeVisible()
  await expect(page.getByText(/Cette histoire est entièrement inventée/)).toBeVisible()
})

test('SolarBot hides the floating duplicate and works from any page', async ({ page }) => {
  await page.goto('/solarbot', { waitUntil: 'domcontentloaded' })
  await expect(page.locator('.solarbot-launcher')).toHaveCount(0)
  await expect(page.getByText(/écrites à l’avance, sans IA/)).toBeVisible()
  expect(await page.evaluate(() => window.scrollY)).toBeLessThan(10)

  await page.goto('/mars', { waitUntil: 'domcontentloaded' })
  // On a phone the floating bubble covered lesson text: SolarBot lives in the tab bar instead.
  if ((page.viewportSize()?.width ?? 1280) <= 720) {
    await expect(page.getByRole('button', { name: 'Ouvrir SolarBot' })).toBeHidden()
    await expect(page.getByRole('navigation', { name: 'Navigation rapide' }).getByRole('link', { name: 'SolarBot' })).toHaveAttribute('href', '/solarbot')
    return
  }
  await page.getByRole('button', { name: 'Ouvrir SolarBot' }).click()
  const dialog = page.getByRole('dialog', { name: 'Discussion avec SolarBot' })
  await dialog.getByRole('button', { name: 'Vie sur Mars ?' }).click()
  await expect(dialog.getByText('jamais trouvé', { exact: true })).toBeInViewport()
})

test('space-weather charts explicitly identify cached NOAA values', async ({ page }) => {
  await page.route('**/api/space-weather-history', route => route.fulfill({ json: {
    kp: [{ time: '2026-08-09T18:00:00Z', kp: 4 }],
    plasma: [{ time: '2026-08-09T19:00:00Z', speed: 430, density: 5.2 }],
    updatedAt: '2026-08-09T20:00:00Z',
    cachedAt: '2026-08-09T19:00:00Z',
    status: 'cached',
    sources: { kp: 'cached', plasma: 'cached' },
  } }))
  await page.goto('/soleil', { waitUntil: 'domcontentloaded' })
  await expect(page.getByText('Dernières valeurs connues', { exact: true })).toHaveCount(2)
  await expect(page.getByText(/Ces données ne sont pas en direct/)).toBeVisible()
  await expect(page.getByText(/Le vent solaire n’est pas actualisé/)).toBeVisible()
})

test('the homepage remembers the 12+ route and shows its appropriate mission', async ({ page }) => {
  await page.goto('/', { waitUntil: 'domcontentloaded' })
  const board = page.locator('.home-mission-board')

  await expect(board.getByText('Pourquoi le ciel est-il bleu ?', { exact: true })).toBeVisible()
  await expect(board.locator('.home-path-card')).toHaveCount(4)
  const twelvePlus = board.getByRole('button', { name: '12+ ans', exact: true })
  await twelvePlus.click()
  await expect(twelvePlus).toHaveAttribute('aria-pressed', 'true')
  await expect(board.getByText('Comment la lumière révèle-t-elle l’Univers ?', { exact: true })).toBeVisible()

  await page.reload({ waitUntil: 'domcontentloaded' })
  await expect(page.locator('.home-mission-board').getByText('Comment la lumière révèle-t-elle l’Univers ?', { exact: true })).toBeVisible()
})

test('parent guide badges keep their spacing and produce a visual artifact', async ({ page }, testInfo) => {
  await gotoSettled(page, '/parents-enseignants')
  const cards = page.locator('.parent-guide')
  await expect(cards).toHaveCount(5)
  await expect(cards.first()).toBeVisible()

  for (let index = 0; index < await cards.count(); index += 1) {
    const badges = cards.nth(index).locator(':scope > div > span')
    await expect(badges).toHaveCount(2)
    await expect(badges.nth(0)).toBeVisible()
    await expect(badges.nth(1)).toBeVisible()
    const first = await badges.nth(0).boundingBox()
    const second = await badges.nth(1).boundingBox()
    expect(first).not.toBeNull()
    expect(second).not.toBeNull()
    if (first && second && Math.abs(first.y - second.y) < 2) {
      expect(first.x + first.width + 2).toBeLessThanOrEqual(second.x)
    }

    const details = cards.nth(index).locator('.parent-guide-detail')
    await expect(details).toHaveCount(2)
    for (let detailIndex = 0; detailIndex < await details.count(); detailIndex += 1) {
      const label = await details.nth(detailIndex).locator('dt').boundingBox()
      const content = await details.nth(detailIndex).locator('dd').boundingBox()
      expect(label).not.toBeNull()
      expect(content).not.toBeNull()
      if (label && content) expect(label.x + label.width + 6).toBeLessThanOrEqual(content.x)
    }
  }

  await page.screenshot({ path: testInfo.outputPath('parents-guide-layout.png'), fullPage: true })
})

const dashboardFixture = {
  updatedAt: '2026-07-22T20:00:00Z',
  exoplanetCount: 6324,
  nearEarthObjectCount: 62011,
  crew: [
    { name: 'Ada', craft: 'Crew Dragon', station: 'ISS' },
    { name: 'Alex', craft: 'Soyuz MS-29', station: 'ISS' },
    { name: 'Lin', craft: 'Shenzhou 23', station: 'Tiangong' },
  ],
  nextLaunch: { name: 'Future mission', net: '2026-08-01T10:00:00Z', agency: 'Agency', rocket: 'Rocket', url: null },
  sources: { exoplanets: true, asteroids: true, crew: true, launches: true },
}

test('homepage KPI counts ISS crew from their vehicles', async ({ page }) => {
  await page.route('**/api/dashboard', route => route.fulfill({ json: dashboardFixture }))
  await page.goto('/', { waitUntil: 'domcontentloaded' })
  const crewKpi = page.locator('.home-kpi', { hasText: 'personnes à bord de l’ISS' })
  await expect(crewKpi.locator('strong')).toHaveText('2')
})

test('ISS KPI use the validated server position feed', async ({ page }) => {
  await page.route('**/api/dashboard', route => route.fulfill({ json: dashboardFixture }))
  await page.route('**/api/iss-position', route => route.fulfill({ json: {
    latitude: 48.5,
    longitude: 2.2,
    altitude: 421.4,
    velocity: 27580,
    timestamp: 1784750400,
    updatedAt: '2026-07-22T20:00:00Z',
  } }))
  await page.goto('/iss', { waitUntil: 'domcontentloaded' })
  await expect(page.locator('.stat-card', { hasText: 'Altitude' }).locator('.stat-value')).toHaveText('421,4 km')
  await expect(page.getByText('2 personnes')).toBeVisible()

  const cards = page.locator('.iss-live-metrics .metric-card')
  await expect(cards).toHaveCount(4)
  const cardHeights = await cards.evaluateAll(elements => elements.map(element => element.getBoundingClientRect().height))
  expect(Math.max(...cardHeights) - Math.min(...cardHeights)).toBeLessThanOrEqual(1)

  const valueTops = await cards.evaluateAll(elements => elements.map(element => (
    element.querySelector('.metric-value')?.getBoundingClientRect().top ?? 0
  )))
  expect(Math.abs(valueTops[0] - valueTops[1])).toBeLessThanOrEqual(2)
  expect(Math.abs(valueTops[2] - valueTops[3])).toBeLessThanOrEqual(2)
})

test('solar KPI render normalized NOAA data', async ({ page }) => {
  await page.route('**/api/space-weather', route => route.fulfill({ json: {
    wind: { speed: 440, density: 8.5, temperature: 220000 },
    magneticField: { bz: -2, bt: 4.6, lat: -25.8, lon: 166 },
    xrayHistory: [2e-7, 3e-7],
    observedAt: '2026-07-22T20:00:00Z',
    updatedAt: '2026-07-22T20:01:00Z',
    sources: { solarWind: true, xray: true },
  } }))
  await page.goto('/soleil', { waitUntil: 'domcontentloaded' })
  await expect(page.getByText('440 km/s', { exact: true })).toBeVisible()
  await expect(page.getByText('8.5 p/cm³', { exact: true })).toBeVisible()
  await expect(page.getByText('-2.0 nT', { exact: true })).toBeVisible()
})

test('a mission stamp is earned by answering, and erasing the passport asks first', async ({ page }) => {
  await page.goto('/ciel', { waitUntil: 'domcontentloaded' })
  // Two of the three questions are drawn at random: read each one and answer it, with one mistake first.
  for (const [round, label] of ['Question 1 sur 2', 'Question 2 sur 2'].entries()) {
    // Wait for the random draw done in the browser, or the question could change under the test.
    const check = page.locator('.mission-check[data-ready]')
    await expect(check.getByText(label)).toBeVisible()
    const question = (await check.locator('h3').innerText()).replace(/[\u00a0\u202f]/g, ' ')
    const data = MISSION_CHECKS.ciel.find(item => question.startsWith(item.question.slice(0, 20)))!
    if (round === 0) {
      await check.locator('.mission-check-choices button').nth((data.answer + 1) % 3).click()
      await expect(page.getByText(/Pas tout à fait/)).toBeVisible()
    }
    await check.locator('.mission-check-choices button').nth(data.answer).click()
  }
  await expect(page.getByText('Bravo, c’est la bonne réponse !')).toBeVisible()

  await page.goto('/passeport', { waitUntil: 'domcontentloaded' })
  await expect(page.getByRole('heading', { name: '1/14 tampon' })).toBeVisible()
  await expect(page.getByRole('button', { name: /Ciel\s*Tamponnée/ })).toBeVisible()

  await page.getByRole('button', { name: 'Effacer mon passeport de cet appareil' }).click()
  await page.getByRole('button', { name: 'Annuler' }).click()
  await expect(page.getByRole('heading', { name: '1/14 tampon' })).toBeVisible()
  await page.getByRole('button', { name: 'Effacer mon passeport de cet appareil' }).click()
  await page.getByRole('button', { name: 'Oui, tout effacer' }).click()
  await expect(page.getByRole('heading', { name: '0/14 tampon' })).toBeVisible()
})
