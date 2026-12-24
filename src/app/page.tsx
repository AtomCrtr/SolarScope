'use client'

import Link from '@/components/ui/LocaleLink'
import { useEffect, useState } from 'react'
import type { DashboardData } from '@/lib/data/space-data'
import MissionPatch, { type PatchName } from '@/components/learning/MissionPatch'
import HomeMissionBoard from '@/components/learning/HomeMissionBoard'
import { useSiteLocale } from '@/components/layout/LanguageToggle'
import { useDaysSince } from '@/lib/client/use-client-value'

const HOME_COPY = {
  fr: {
    title: ['À toi d’explorer !', 'Choisis ta mission', 'et décolle pour l’espace.'],
    bubble: 'Salut ! Je suis Cosmo, je t’accompagne dans chaque mission.',
    dataBandTitle: 'Le ciel en chiffres', dataBandText: 'Chaque chiffre affiche sa source. Si un service ne répond pas, on le dit.', dataBandLink: 'Voir toutes nos sources',
    intro: 'Apprends, observe et comprends l’Univers avec des missions courtes, des vraies images et des mots simples.',
    exploreTitle: 'Toutes les missions', exploreText: 'Chaque mission a son écusson. Réponds à ses questions pour l’ajouter à ton passeport.',
    launch: 'PROCHAIN DÉPART',
    live: 'EN DIRECT', missionsLinkLabel: 'Voir les missions',
    kpis: { exoplanets: 'exoplanètes confirmées', asteroids: 'objets proches catalogués', crew: 'personnes à bord de l’ISS', perseverance: 'jours martiens de Perseverance', perseveranceSince: 'Depuis le 18 février 2021' },
  },
  en: {
    title: ['Hello explorer!', 'Choose a mission', 'and launch into space.'],
    bubble: 'Hi! I’m Cosmo, I’ll guide you on every mission.',
    dataBandTitle: 'The sky in numbers', dataBandText: 'Every number shows its source. If a service does not respond, we say so.', dataBandLink: 'See all our sources',
    intro: 'Learn, observe and understand the Universe through short missions, real images and simple words.',
    exploreTitle: 'All the missions', exploreText: 'Every mission has its own patch. Answer its questions to add it to your passport.',
    launch: 'NEXT LAUNCH',
    live: 'LIVE', missionsLinkLabel: 'View missions',
    kpis: { exoplanets: 'confirmed exoplanets', asteroids: 'catalogued near-Earth objects', crew: 'people aboard the ISS', perseverance: 'Perseverance sols', perseveranceSince: 'Since February 18, 2021' },
  },
} as const

const CATEGORIES = [
  {
    number: '01', title: 'Système solaire',
    pages: [
      { title: 'Soleil', href: '/soleil' }, { title: 'Planètes', href: '/planetes' },
      { title: 'Mars', href: '/mars' }, { title: 'Astéroïdes', href: '/asteroides' },
      { title: 'Météorites', href: '/meteorites' },
    ],
  },
  {
    number: '02', title: 'Exploration humaine',
    pages: [{ title: 'ISS Tracker', href: '/iss' }, { title: 'Missions', href: '/missions' }],
  },
  {
    number: '03', title: 'Univers profond',
    pages: [
      { title: 'Webb', href: '/jwst' }, { title: 'Ciel ce soir', href: '/ciel' },
      { title: 'Photo du jour', href: '/photo-du-jour' }, { title: 'Exoplanètes', href: '/exoplanetes' },
    ],
  },
  {
    number: '04', title: 'Apprendre',
    pages: [{ title: 'Actualités', href: '/actualites' }, { title: 'Quiz spatial', href: '/quiz' }, { title: 'SolarBot', href: '/solarbot' }],
  },
]

const CATEGORY_EN: Record<string, { title: string; pages: Record<string, string> }> = {
  '01': {
    title: 'Solar System',
    pages: { '/soleil': 'Sun', '/planetes': 'Planets', '/mars': 'Mars', '/asteroides': 'Asteroids', '/meteorites': 'Meteorites' },
  },
  '02': {
    title: 'Human exploration',
    pages: { '/iss': 'ISS Tracker', '/missions': 'Missions' },
  },
  '03': {
    title: 'Deep Universe',
    pages: { '/jwst': 'Webb', '/ciel': 'Tonight’s sky', '/photo-du-jour': 'Picture of the Day', '/exoplanetes': 'Exoplanets' },
  },
  '04': {
    title: 'Learn',
    pages: { '/actualites': 'News', '/quiz': 'Space quiz', '/solarbot': 'SolarBot' },
  },
}

const EARTH_DAYS_PER_SOL = 1.02749125

function useCountdown(target: string | undefined) {
  const [remaining, setRemaining] = useState<number | null>(() => target ? Math.max(0, new Date(target).getTime() - Date.now()) : null)

  useEffect(() => {
    if (!target) return

    const targetTime = new Date(target).getTime()
    const tick = () => setRemaining(Math.max(0, targetTime - Date.now()))
    tick()
    const interval = setInterval(tick, 1_000)
    return () => clearInterval(interval)
  }, [target])

  return target ? remaining : null
}

function formatCountdown(ms: number | null, locale: 'fr' | 'en') {
  if (ms === null) return '—'
  const days = Math.floor(ms / 86_400_000)
  const hours = Math.floor((ms % 86_400_000) / 3_600_000)
  const minutes = Math.floor((ms % 3_600_000) / 60_000)
  if (days > 0) return locale === 'fr' ? `${days} j ${hours} h ${minutes} min` : `${days}d ${hours}h ${minutes}m`
  return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}`
}

function formatRemoteKpi(value: number | null | undefined, available: boolean | undefined, loading: boolean, locale: 'fr' | 'en') {
  if (loading) return '…'
  if (!available || value === null || value === undefined) return locale === 'fr' ? 'Indisponible' : 'Unavailable'
  return value.toLocaleString(locale === 'fr' ? 'fr-FR' : 'en-US')
}

export default function HomePage() {
  const locale = useSiteLocale()
  const copy = HOME_COPY[locale]
  const [data, setData] = useState<DashboardData | null>(null)
  const [dataError, setDataError] = useState(false)

  useEffect(() => {
    const controller = new AbortController()
    fetch('/api/dashboard', { signal: controller.signal })
      .then(response => {
        if (!response.ok) throw new Error('dashboard unavailable')
        return response.json() as Promise<DashboardData>
      })
      .then(payload => setData(payload))
      .catch(error => {
        if (error instanceof DOMException && error.name === 'AbortError') return
        setDataError(true)
      })
    return () => controller.abort()
  }, [])

  const countdown = useCountdown(data?.nextLaunch?.net)
  const dashboardLoading = data === null && !dataError
  const issCrew = data?.crew.filter(member => member.station === 'ISS').length ?? null
  const perseveranceDays = useDaysSince('2021-02-18')
  const categories = locale === 'en'
    ? CATEGORIES.map(category => ({
        ...category,
        title: CATEGORY_EN[category.number].title,
        pages: category.pages.map(page => ({ ...page, title: CATEGORY_EN[category.number].pages[page.href] })),
      }))
    : CATEGORIES

  const kpis = [
    {
      value: formatRemoteKpi(data?.exoplanetCount, data?.sources.exoplanets, dashboardLoading, locale),
      label: copy.kpis.exoplanets, source: 'NASA Exoplanet Archive', color: '#C4B5FD', live: data?.sources.exoplanets,
    },
    {
      value: formatRemoteKpi(data?.nearEarthObjectCount, data?.sources.asteroids, dashboardLoading, locale),
      label: copy.kpis.asteroids, source: 'NASA NeoWs', color: '#FFB27A', live: data?.sources.asteroids,
    },
    {
      value: formatRemoteKpi(issCrew, data?.sources.crew, dashboardLoading, locale),
      label: copy.kpis.crew, source: 'People in Space', color: '#8EC5FF', live: data?.sources.crew,
    },
    {
      value: perseveranceDays === null
        ? '…'
        : Math.floor(perseveranceDays / EARTH_DAYS_PER_SOL).toLocaleString(locale === 'fr' ? 'fr-FR' : 'en-US'),
      label: copy.kpis.perseverance, source: copy.kpis.perseveranceSince, color: '#FF8A7A', live: false,
    },
  ]

  return (
    <>
      <HomeMissionBoard
        locale={locale}
        hero={{ greeting: copy.title[0], title: `${copy.title[1]} ${copy.title[2]}`, intro: copy.intro, bubble: copy.bubble }}
      />

      <section className="container home-data-band" aria-labelledby="home-data-title">
        <header className="home-data-heading">
          <h2 id="home-data-title">{copy.dataBandTitle}</h2>
          {!dataError && <span className="data-live"><span aria-hidden="true" />{copy.live}</span>}
          <p>{copy.dataBandText} <Link href="/sources">{copy.dataBandLink}</Link></p>
        </header>
        <div className="home-kpi-grid">
          {kpis.map(kpi => (
            <article key={kpi.label} className="home-kpi">
              <strong className={kpi.value === '…' ? 'is-loading' : kpi.value === 'Indisponible' || kpi.value === 'Unavailable' ? 'is-unavailable' : undefined} aria-busy={kpi.value === '…' || undefined} style={{ color: kpi.color }}>{kpi.value}</strong>
              <span className="home-kpi-label">{kpi.label}</span>
              <small>{kpi.source}</small>
            </article>
          ))}
        </div>
      </section>

      {data?.nextLaunch && (
        <section className="container launch-brief">
          <div className="launch-brief-label"><span>{copy.launch}</span><span className="live-orb" /></div>
          <div className="launch-brief-main">
            <div>
              <h2>{data.nextLaunch.name}</h2>
              <p>{data.nextLaunch.agency} · {data.nextLaunch.rocket}</p>
            </div>
            <div className="launch-countdown">
              <strong>{formatCountdown(countdown, locale)}</strong>
              <span>{new Date(data.nextLaunch.net).toLocaleDateString(locale === 'fr' ? 'fr-FR' : 'en-US', { day: 'numeric', month: 'long', year: 'numeric' })}</span>
            </div>
            <Link href="/missions" aria-label={copy.missionsLinkLabel}>→</Link>
          </div>
        </section>
      )}

      <section className="container home-explore">
        <header className="home-section-heading">
          <h2>{copy.exploreTitle}</h2>
          <p>{copy.exploreText}</p>
        </header>

        <div className="home-category-grid">
          {categories.map(category => (
            <article key={category.title} className="home-category" style={{ '--patches': category.pages.length } as React.CSSProperties}>
              <h3>{category.title}</h3>
              <nav aria-label={category.title}>
                {category.pages.map(page => (
                  <Link key={page.href} href={page.href}>
                    <MissionPatch name={page.href.slice(1) as PatchName} />
                    {page.title}
                  </Link>
                ))}
              </nav>
            </article>
          ))}
        </div>
      </section>
    </>
  )
}
