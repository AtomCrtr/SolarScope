'use client'

import { useMemo } from 'react'
import { useSiteLocale, type SiteLocale } from '@/components/layout/LanguageToggle'
import { distanceFromEarthKm } from '@/lib/astronomy/planet-distance'
import { placeLabels } from '@/lib/astronomy/solar-map'
import { ALL_PLANETS_MAP, INNER_PLANETS_MAP, MAP_PLANETS, mapPlanets, PHONE_FONT, type OrbitMapLayout } from '@/lib/astronomy/solar-map-layout'
import { formatDistance } from '@/lib/astronomy/travel'

const COPY = {
    fr: {
        title: 'Système solaire aujourd’hui', computed: (date: string) => `Positions des planètes calculées pour le ${date}, vues d’au-dessus du Soleil.`,
        all: 'Les huit planètes', allNote: 'Les orbites sont resserrées pour tenir ici. En vrai, Neptune est 30 fois plus loin du Soleil que la Terre.',
        inner: 'Les quatre plus proches du Soleil', innerNote: 'Ici, les distances entre les orbites sont à l’échelle. La taille des planètes ne l’est pas.',
        mapLabel: 'Carte du Système solaire : touche une planète pour l’explorer', innerLabel: 'Zoom sur les quatre planètes les plus proches du Soleil : touche une planète pour l’explorer',
        explore: (name: string) => `Explorer ${name}`, hint: 'Touche une planète pour l’explorer en 3D.', here: 'Tu es ici', away: (distance: string) => `à ${distance} de nous`, date: 'fr-FR',
    },
    en: {
        title: 'The Solar System today', computed: (date: string) => `Planet positions worked out for ${date}, seen from above the Sun.`,
        all: 'The eight planets', allNote: 'The orbits are squeezed to fit here. In reality, Neptune is 30 times farther from the Sun than Earth.',
        inner: 'The four closest to the Sun', innerNote: 'Here, the distances between the orbits are to scale. The sizes of the planets are not.',
        mapLabel: 'Map of the Solar System: tap a planet to explore it', innerLabel: 'Zoom on the four planets closest to the Sun: tap a planet to explore it',
        explore: (name: string) => `Explore ${name}`, hint: 'Tap a planet to explore it in 3D.', here: 'You are here', away: (distance: string) => `${distance} away`, date: 'en-GB',
    },
}

function OrbitMap({ map, date, locale, title, note, label }: { map: OrbitMapLayout; date: Date; locale: SiteLocale; title: string; note: string; label: string }) {
    const t = COPY[locale]
    const planets = useMemo(() => mapPlanets(map, date, locale), [map, date, locale])
    const names = useMemo(() => placeLabels(planets, map.size, PHONE_FONT[map.id], map.sunRadius), [planets, map])
    const center = map.size / 2
    return (
        <figure className="solar-map">
            <figcaption><strong>{title}</strong><span>{note}</span></figcaption>
            <svg role="group" aria-label={label} viewBox={`0 0 ${map.size} ${map.size}`} data-map={map.id}>
                {map.orbits.map(orbit => <circle key={orbit.id} className="solar-map-orbit" cx={center} cy={center} r={orbit.radius} />)}
                <circle cx={center} cy={center} r={map.sunRadius * 1.5} fill="#ffb454" opacity="0.18" />
                <circle cx={center} cy={center} r={map.sunRadius} fill="#ffb454" />
                {planets.map(planet => (
                    <a key={planet.id} href={`#planete-${planet.id}`} aria-label={t.explore(planet.label)} className="solar-map-planet">
                        <circle cx={planet.x} cy={planet.y} r={planet.r} fill={planet.color} />
                        {planet.id === 'saturn' && <ellipse cx={planet.x} cy={planet.y} rx={planet.r * 1.8} ry={planet.r * 0.55} fill="none" stroke={planet.color} strokeWidth="3" transform={`rotate(-18 ${planet.x} ${planet.y})`} />}
                        {/* Larger invisible target so small planets are easy to tap. */}
                        <circle cx={planet.x} cy={planet.y} r={18} fill="transparent" />
                    </a>
                ))}
                {/* Names stay above every planet; the links already carry them for screen readers. */}
                {names.map((name, i) => <text key={name.id} className="solar-map-name" x={name.x} y={name.y} fill={planets[i].color} aria-hidden="true">{planets[i].label}</text>)}
            </svg>
        </figure>
    )
}

export default function SolarSystem2D() {
    const locale = useSiteLocale()
    const t = COPY[locale]
    // One date for both maps and the distances.
    const today = useMemo(() => new Date(), [])
    const distances = useMemo(() => new Map(MAP_PLANETS.map(p => [p.id, distanceFromEarthKm(p.id, today)])), [today])

    return (
        <div style={{ padding: '1.5rem' }}>
            <h2 className="section-title" style={{ color: 'var(--text)', marginBottom: '0.25rem' }}>{t.title}</h2>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '1rem' }}>{t.computed(today.toLocaleDateString(t.date, { day: 'numeric', month: 'long', year: 'numeric' }))}</p>

            <div className="solar-maps">
                <OrbitMap map={ALL_PLANETS_MAP} date={today} locale={locale} title={t.all} note={t.allNote} label={t.mapLabel} />
                <OrbitMap map={INNER_PLANETS_MAP} date={today} locale={locale} title={t.inner} note={t.innerNote} label={t.innerLabel} />
            </div>

            {/* Planet cards: today's real distance, opening the explorer. */}
            <p style={{ marginTop: '1rem', color: 'var(--text-subtle)', fontSize: '0.9rem' }}>{t.hint}</p>
            <ul className="solar-map-cards">
                {MAP_PLANETS.map(p => {
                    const km = distances.get(p.id) ?? null
                    return (
                        <li key={p.id}>
                            <a href={`#planete-${p.id}`} style={{ '--planet-color': p.color } as React.CSSProperties}>
                                <span className="solar-map-card-name"><span aria-hidden="true" style={{ color: p.color }}>{p.symbol}</span>{p[locale]}</span>
                                <span className="solar-map-card-meta">{km === null ? t.here : t.away(formatDistance(km, locale))}</span>
                            </a>
                        </li>
                    )
                })}
            </ul>
        </div>
    )
}
