import { readdir, readFile } from 'node:fs/promises'
import path from 'node:path'
import { setTimeout as wait } from 'node:timers/promises'
import { unhealthySources } from './health-report.mjs'

const sourceRoot = path.resolve('src/app')
const solarBotSourcesFile = path.resolve('src/lib/content/solarbot-sources.ts')
const siteUrl = (process.env.SITE_URL || 'https://solar-scope.vercel.app').replace(/\/$/, '')

async function collectFiles(directory) {
  const entries = await readdir(directory, { withFileTypes: true })
  const nested = await Promise.all(entries.map(entry => {
    const target = path.join(directory, entry.name)
    return entry.isDirectory() ? collectFiles(target) : entry.name.endsWith('.tsx') ? [target] : []
  }))
  return nested.flat()
}

const youtubeIds = new Set()
const fallbackUrls = new Set()
const solarBotSourceUrls = new Set()
const failures = []
for (const file of await collectFiles(sourceRoot)) {
  const source = await readFile(file, 'utf8')
  for (const match of source.matchAll(/https:\/\/www\.youtube\.com\/watch\?v=([A-Za-z0-9_-]+)/g)) youtubeIds.add(match[1])
  for (const match of source.matchAll(/fallback:\s*'([^']+)'/g)) fallbackUrls.add(match[1])
}

const solarBotSourceCode = await readFile(solarBotSourcesFile, 'utf8')
for (const match of solarBotSourceCode.matchAll(/href:\s*'(https:\/\/[^']+)'/g)) solarBotSourceUrls.add(match[1])

for (const url of fallbackUrls) {
  try {
    const response = await fetch(url, { redirect: 'follow', signal: AbortSignal.timeout(20_000) })
    if (!response.ok) throw new Error(`HTTP ${response.status}`)
    console.log(`Fallback OK ${new URL(url).hostname}`)
  } catch (error) {
    failures.push(`Fallback ${url}: ${error instanceof Error ? error.message : 'unknown error'}`)
  }
}

for (const id of youtubeIds) {
  const url = `https://www.youtube.com/oembed?url=${encodeURIComponent(`https://www.youtube.com/watch?v=${id}`)}&format=json`
  try {
    const response = await fetch(url, { signal: AbortSignal.timeout(15_000) })
    if (!response.ok) throw new Error(`HTTP ${response.status}`)
    console.log(`YouTube OK  ${id}`)
  } catch (error) {
    failures.push(`YouTube ${id}: ${error instanceof Error ? error.message : 'unknown error'}`)
  }
}

for (const url of solarBotSourceUrls) {
  try {
    const response = await fetch(url, {
      redirect: 'follow',
      headers: { 'User-Agent': 'SolarScope scientific source checker' },
      signal: AbortSignal.timeout(20_000),
    })
    if (!response.ok) throw new Error(`HTTP ${response.status}`)
    console.log(`SolarBot OK ${new URL(url).hostname}${new URL(url).pathname}`)
  } catch (error) {
    failures.push(`SolarBot source ${url}: ${error instanceof Error ? error.message : 'unknown error'}`)
  }
}

try {
  let down = []
  // A source can miss one request: only report those still down after three tries.
  for (let attempt = 1; attempt <= 3; attempt += 1) {
    const response = await fetch(`${siteUrl}/api/health`, { signal: AbortSignal.timeout(30_000) })
    down = unhealthySources(await response.json().catch(() => null))
    if (!down.length) break
    if (attempt < 3) await wait(15_000)
  }
  if (down.length) throw new Error(`source(s) down: ${down.join(', ')}`)
  console.log(`Health OK   ${siteUrl}/api/health`)
} catch (error) {
  failures.push(`Health endpoint: ${error instanceof Error ? error.message : 'unknown error'}`)
}

console.log(`Checked ${youtubeIds.size} unique YouTube resource(s), ${fallbackUrls.size} fallback resource(s) and ${solarBotSourceUrls.size} SolarBot source(s).`)
if (failures.length) {
  console.error(failures.join('\n'))
  process.exit(1)
}
