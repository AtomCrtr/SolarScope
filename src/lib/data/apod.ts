import { unstable_cache } from 'next/cache'
import { decodeEntities } from './space-data'

export type ApodEntry = {
  date: string
  title: string
  explanation: string
  /** Description of the picture, in English. */
  alt: string
  media_type: 'image' | 'video'
  /** Picture file. For a video, its first frame. */
  image: string
  /** Article on the NASA site, where the video can be played. */
  page: string
  copyright?: string
}

export type ApodResult = {
  photos: ApodEntry[]
  source: 'nasa' | 'fallback'
}

const FALLBACK_APOD: ApodEntry[] = [{
  date: '2022-07-13',
  title: 'Le premier champ profond du télescope Webb',
  explanation: 'Cette image montre l’amas de galaxies SMACS 0723. La gravité de l’amas agit comme une loupe et révèle des galaxies beaucoup plus lointaines. Elle fait partie des premières images scientifiques publiées par le télescope spatial James Webb.',
  alt: 'Des milliers de galaxies de toutes les couleurs sur un fond noir.',
  media_type: 'image',
  image: '/smacs0723.png',
  page: 'https://apod.nasa.gov/apod/ap220713.html',
  copyright: 'NASA, ESA, CSA et STScI',
}]

let lastKnownApod: ApodEntry[] = FALLBACK_APOD

const RECENT_DAYS = 13

function plainText(value: unknown): string {
  if (typeof value !== 'string') return ''
  return decodeEntities(value.replace(/<(?:br|\/p)\b[^>]*>/gi, ' ').replace(/<[^>]+>/g, ''))
    .replace(/\s+/g, ' ')
    .trim()
}

function secureUrl(value: unknown): string | null {
  return typeof value === 'string' && value.startsWith('https://') ? value : null
}

function normalizeEntry(value: unknown): ApodEntry | null {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return null
  const item = value as Record<string, unknown>
  const title = plainText(item.title)
  const explanation = plainText(item.explanation)
    .replace(/^Explanation:\s*/i, '')
    .replace(/\s*Tomorrow['’]s picture:.*$/i, '')
  const image = secureUrl(item.hdurl)
  const page = secureUrl(item.permalink) ?? secureUrl(item.url)
  if (
    typeof item.date !== 'string'
    || (item.media_type !== 'image' && item.media_type !== 'video')
    || !title || !explanation || !image || !page
  ) return null

  return {
    date: item.date,
    title,
    explanation,
    alt: plainText(item.alt) || title,
    media_type: item.media_type,
    image,
    page,
    copyright: plainText(item.copyright) || undefined,
  }
}

/** Oldest first. The service ignores date ranges and answers with about a month of pictures. */
export function normalizeApodPayload(payload: unknown): ApodEntry[] {
  if (!Array.isArray(payload)) return []
  return payload
    .map(normalizeEntry)
    .filter((entry): entry is ApodEntry => Boolean(entry))
    .sort((a, b) => a.date.localeCompare(b.date))
    .slice(-RECENT_DAYS)
}

const getCachedNasaApod = unstable_cache(async () => {
  // Replaces api.nasa.gov/planetary/apod, taken offline by NASA on December 1, 2026.
  const response = await fetch('https://science.nasa.gov/wp-json/wp/v2/apod-basic', {
    signal: AbortSignal.timeout(10_000),
    cache: 'no-store',
    headers: { 'User-Agent': 'SolarScope/1.0 educational astronomy app' },
  })
  if (!response.ok) throw new Error(`NASA APOD ${response.status}`)
  const photos = normalizeApodPayload(await response.json())
  if (!photos.length) throw new Error('NASA APOD returned no usable content')
  return photos
}, ['nasa-apod-recent-v3'], { revalidate: 3600 })

export async function getApodWithFallback(): Promise<ApodResult> {
  try {
    const photos = await getCachedNasaApod()
    lastKnownApod = photos
    return { photos, source: 'nasa' }
  } catch {
    return { photos: lastKnownApod, source: 'fallback' }
  }
}
