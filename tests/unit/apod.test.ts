import { describe, expect, it } from 'vitest'
import { normalizeApodPayload } from '../../src/lib/data/apod'

// Shape of https://science.nasa.gov/wp-json/wp/v2/apod-basic, which replaced api.nasa.gov/planetary/apod.
const entry = (overrides: Record<string, unknown> = {}) => ({
  date: '2026-12-21',
  title: 'NGC 1365: The Great Barred Spiral Galaxy',
  permalink: 'https://science.nasa.gov/image-article/apod-2026-december-21/',
  url: 'https://science.nasa.gov/image-article/apod-2026-december-21/',
  hdurl: 'https://assets.science.nasa.gov/content/dam/NGC1365.jpg',
  media_type: 'image',
  explanation: 'A galaxy.',
  copyright: 'Ada',
  alt: 'A spiral galaxy.',
  ...overrides,
})

describe('NASA APOD normalization', () => {
  it('uses the picture file as image and the article as link', () => {
    expect(normalizeApodPayload([entry()])).toEqual([{
      date: '2026-12-21',
      title: 'NGC 1365: The Great Barred Spiral Galaxy',
      explanation: 'A galaxy.',
      alt: 'A spiral galaxy.',
      media_type: 'image',
      image: 'https://assets.science.nasa.gov/content/dam/NGC1365.jpg',
      page: 'https://science.nasa.gov/image-article/apod-2026-december-21/',
      copyright: 'Ada',
    }])
  })

  it('turns HTML texts into plain text, without the label and the teaser for tomorrow', () => {
    const [photo] = normalizeApodPayload([entry({
      explanation: '<strong>Explanation:</strong> What is a <a href="https://x.test/">nebula</a>? It&#8217;s gas &amp; dust.<br><br><strong>Tomorrow\'s picture:</strong> lit up like a tree',
      copyright: '<a href="https://x.test/">Ada</a>; ESO',
      alt: 'The star&#039;s motion.',
    })])
    expect(photo.explanation).toBe('What is a nebula? It’s gas & dust.')
    expect(photo.copyright).toBe('Ada; ESO')
    expect(photo.alt).toBe('The star\'s motion.')
  })

  it('sorts from oldest to newest and drops unusable entries', () => {
    expect(normalizeApodPayload([
      entry({ date: '2026-12-22', media_type: 'video' }),
      entry(),
      entry({ date: '2026-12-20', hdurl: 'http://insecure.test/a.jpg' }),
      entry({ date: '2026-12-19', permalink: 'javascript:alert(1)', url: '' }),
      { title: 'Invalid' },
    ]).map(photo => photo.date)).toEqual(['2026-12-21', '2026-12-22'])
  })

  it('keeps the 13 most recent days, since the service ignores date ranges', () => {
    const month = Array.from({ length: 25 }, (_, index) => entry({ date: `2026-12-${String(25 - index).padStart(2, '0')}` }))
    const photos = normalizeApodPayload(month)
    expect(photos).toHaveLength(13)
    expect(photos.at(-1)?.date).toBe('2026-12-25')
  })
})
