'use client'

import { useEffect, useState } from 'react'
import SpaceIcon from '@/components/ui/SpaceIcon'
import { useSiteLocale } from '@/components/layout/LanguageToggle'
import { readSpaceWeatherHistoryCache, storeSpaceWeatherHistoryCache } from '@/lib/client/space-weather-history-cache'
import type { HistorySourceState, PlasmaEntry, SpaceWeatherHistoryPayload } from '@/lib/data/space-weather-history'

interface SolarFlare {
    beginTime: string
    peakTime: string
    endTime?: string
    classType: string
    sourceLocation?: string
    linkedEvents?: unknown[]
}

function getFlareColor(cls: string): string {
    if (cls.startsWith('X')) return '#f87171'
    if (cls.startsWith('M')) return '#f97316'
    if (cls.startsWith('C')) return '#f59e0b'
    return '#94a3b8'
}

function getFlareDesc(cls: string, en = false): string {
    if (cls.startsWith('X')) return en ? 'Major — possible radio blackout' : 'Majeure — radio blackout possible'
    if (cls.startsWith('M')) return en ? 'Moderate — radio disruption' : 'Modérée — perturbations radio'
    if (cls.startsWith('C')) return en ? 'Weak — minor effect' : 'Faible — effet mineur'
    return en ? 'Minimal' : 'Minimale'
}

export default function SolarFlareHistory() {
    const en = useSiteLocale() === 'en'
    const [flares, setFlares] = useState<SolarFlare[]>([])
    const [wind, setWind] = useState<PlasmaEntry[]>([])
    const [flareLoading, setFlareLoading] = useState(true)
    const [flaresAvailable, setFlaresAvailable] = useState(true)
    const [windLoading, setWindLoading] = useState(true)
    const [windState, setWindState] = useState<HistorySourceState>('unavailable')
    const [windCachedAt, setWindCachedAt] = useState<string | null>(null)

    useEffect(() => {
        // Solar flare history (NASA DONKI). An error must not look like « no flares ».
        fetch('/api/solar-flares')
            .then(async r => {
                const data: unknown = r.ok ? await r.json() : null
                if (!Array.isArray(data)) throw new Error('solar flares unavailable')
                setFlares((data as SolarFlare[]).slice(-20).reverse())
            })
            .catch(() => setFlaresAvailable(false))
            .finally(() => setFlareLoading(false))

        // Solar wind data (NOAA real-time)
        fetch('/api/space-weather-history')
            .then(async r => ({ ok: r.ok, payload: await r.json() as SpaceWeatherHistoryPayload }))
            .then(({ ok, payload }) => {
                if (ok) storeSpaceWeatherHistoryCache(payload)
                const localCache = readSpaceWeatherHistoryCache()
                const rows = Array.isArray(payload.plasma) && payload.plasma.length ? payload.plasma : localCache?.plasma ?? []
                const recent = rows.slice(-48)
                setWind(recent)
                const usingLocalCache = !payload.plasma?.length && Boolean(localCache?.plasma.length)
                setWindState(recent.length ? (usingLocalCache ? 'cached' : payload.sources?.plasma ?? 'live') : 'unavailable')
                setWindCachedAt(usingLocalCache ? localCache?.updatedAt ?? null : payload.cachedAt ?? payload.updatedAt ?? null)
            })
            .catch(() => setWindState('unavailable'))
            .finally(() => setWindLoading(false))
    }, [])

    const latestWind = wind[wind.length - 1]

    // Compute a simple bar chart for solar wind speed using SVG
    const maxSpeed = Math.max(...wind.map(w => w.speed), 700)
    const windChart = wind.slice(-24)

    return (
        <>
            {/* Solar Wind */}
            <div className="card" style={{ padding: '1.75rem', marginBottom: '2rem' }}>
                {windState === 'cached' && (
                    <div role="status" className="space-data-status is-cached">
                        <strong>{en ? 'Last known values' : 'Dernières valeurs connues'}</strong>
                        <span>{en ? 'Solar wind data is not up to date' : 'Le vent solaire n’est pas actualisé'}{windCachedAt ? ` · ${en ? 'cached on' : 'cache du'} ${new Date(windCachedAt).toLocaleString(en ? 'en-GB' : 'fr-FR')}` : ''}.</span>
                    </div>
                )}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.25rem', flexWrap: 'wrap', gap: '0.75rem' }}>
                    <div>
                        <h2 className="section-title" style={{ color: '#60a5fa', marginBottom: '0.25rem' }}>
                            {en ? 'Solar wind — ACE/DSCOVR data' : 'Vent Solaire — Données ACE/DSCOVR'}
                        </h2>
                        <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>{en
                            ? `${windState === 'cached' ? 'Cached' : 'Real-time'} measurements 1.5 million km from Earth (L1)`
                            : `Mesures ${windState === 'cached' ? 'mises en cache' : 'en temps réel'} à 1,5 million km de la Terre (L1)`}</p>
                    </div>
                    {latestWind && (
                        <div style={{ display: 'flex', gap: '1rem' }}>
                            <div style={{ textAlign: 'center', padding: '0.75rem 1rem', background: 'rgba(59,130,246,0.1)', border: '1px solid rgba(59,130,246,0.25)', borderRadius: '0.75rem' }}>
                                <div style={{ color: '#60a5fa', fontWeight: 900, fontFamily: 'var(--font-display)', fontSize: '1.5rem' }}>{Math.round(latestWind.speed)}</div>
                                <div style={{ color: 'var(--text-muted)', fontSize: '0.75rem', fontWeight: 600 }}>km/s</div>
                            </div>
                            <div style={{ textAlign: 'center', padding: '0.75rem 1rem', background: 'rgba(6,182,212,0.1)', border: '1px solid rgba(6,182,212,0.25)', borderRadius: '0.75rem' }}>
                                <div style={{ color: '#22d3ee', fontWeight: 900, fontFamily: 'var(--font-display)', fontSize: '1.5rem' }}>{latestWind.density.toFixed(1)}</div>
                                <div style={{ color: 'var(--text-muted)', fontSize: '0.75rem', fontWeight: 600 }}>p/cm³</div>
                            </div>
                        </div>
                    )}
                </div>

                {windLoading ? (
                    <div role="status" className="space-data-empty">⏳ Chargement du vent solaire NOAA…</div>
                ) : windState === 'unavailable' || !windChart.length ? (
                    <div role="status" className="space-data-empty is-unavailable">
                        <SpaceIcon name="signal" size={18} className="inline-icon" /> {en ? 'Solar wind data temporarily unavailable. No empty curve is shown as a real measurement.' : 'Données du vent solaire temporairement indisponibles. Aucune courbe vide n’est présentée comme une mesure réelle.'}
                    </div>
                ) : <>
                {/* SVG wind speed chart */}
                <div style={{ background: 'rgba(0,0,0,0.2)', borderRadius: '0.75rem', overflow: 'hidden', padding: '0.5rem' }}>
                    <svg role="img" aria-label="Historique de la vitesse du vent solaire" width="100%" viewBox={`0 0 ${windChart.length * 14} 80`} preserveAspectRatio="none" style={{ display: 'block', height: 80 }}>
                        {/* Fill area */}
                        <defs>
                            <linearGradient id="windGrad" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.6" />
                                <stop offset="100%" stopColor="#3b82f6" stopOpacity="0.05" />
                            </linearGradient>
                        </defs>
                        {windChart.length > 1 && (
                            <polyline
                                fill="url(#windGrad)"
                                stroke="#3b82f6"
                                strokeWidth="1.5"
                                points={windChart.map((w, i) => {
                                    const x = i * 14 + 7
                                    const y = 75 - (w.speed / maxSpeed) * 65
                                    return `${x},${y}`
                                }).join(' ') + ` ${(windChart.length - 1) * 14 + 7},75 7,75`}
                            />
                        )}
                        {/* Threshold line 500 km/s */}
                        <line
                            x1="0" y1={75 - (500 / maxSpeed) * 65}
                            x2={windChart.length * 14} y2={75 - (500 / maxSpeed) * 65}
                            stroke="#f97316" strokeWidth="1" strokeDasharray="3,3" opacity="0.6"
                        />
                    </svg>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '0.4rem', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                    <span>{en ? '12h ago' : 'Il y a 12h'}</span>
                    <span style={{ color: '#f97316' }}>{en ? '— 500 km/s threshold' : '— seuil 500 km/s'}</span>
                    <span>{windState === 'cached' ? (en ? 'Last measurement' : 'Dernière mesure') : (en ? 'Now' : 'Maintenant')}</span>
                </div>
                </>}
            </div>

            {/* Flare history */}
            <div className="card" style={{ padding: '1.75rem', marginBottom: '2rem' }}>
                <h2 className="section-title" style={{ color: '#fbbf24', marginBottom: '1.25rem' }}>
                    {en ? 'Solar flare history — last 30 days' : 'Historique Éruptions Solaires — 30 derniers jours'}
                </h2>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem', marginBottom: '1.25rem' }}>
                    {en ? 'Source: NASA DONKI (Database Of Notifications, Knowledge, Information) · Updated every hour' : 'Source : NASA DONKI (Database Of Notifications, Knowledge, Information) · Actualisé chaque heure'}
                </p>

                {flareLoading ? (
                    <div style={{ textAlign: 'center', padding: '2rem', color: 'var(--text-muted)' }}>⏳ {en ? 'Loading flares…' : 'Chargement des éruptions…'}</div>
                ) : !flaresAvailable ? (
                    <div role="status" className="space-data-empty is-unavailable">
                        <SpaceIcon name="signal" size={18} className="inline-icon" /> {en ? 'Flare list temporarily unavailable. We cannot say whether the Sun has been quiet.' : 'Liste des éruptions temporairement indisponible. On ne peut pas dire si le Soleil a été calme.'}
                    </div>
                ) : flares.length === 0 ? (
                    <div style={{ textAlign: 'center', padding: '2rem', color: 'var(--text-muted)' }}>
                        <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}><SpaceIcon name="sun" size={18} className="inline-icon" /></div>
                        {en ? 'No significant flares in the last 30 days — a quiet period!' : 'Aucune éruption significative ces 30 derniers jours — période calme !'}
                    </div>
                ) : (
                    <>
                        {/* Class summary badges */}
                        <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', marginBottom: '1.25rem' }}>
                            {(['X', 'M', 'C', 'B'] as const).map(cls => {
                                const count = flares.filter(f => f.classType?.startsWith(cls)).length
                                if (!count) return null
                                const color = getFlareColor(cls)
                                return (
                                    <div key={cls} style={{ padding: '0.5rem 1rem', borderRadius: '0.625rem', background: `${color}12`, border: `1px solid ${color}30`, textAlign: 'center' }}>
                                        <div style={{ color, fontWeight: 900, fontFamily: 'var(--font-display)', fontSize: '1.4rem', lineHeight: 1 }}>{count}</div>
                                        <div style={{ color, fontSize: '0.75rem', fontWeight: 700 }}>{en ? 'Class' : 'Classe'} {cls}</div>
                                    </div>
                                )
                            })}
                        </div>

                        {/* Flare table */}
                        <div role="region" tabIndex={0} aria-label={en ? 'Solar flare table' : 'Tableau des éruptions solaires'} style={{ overflowX: 'auto', borderRadius: '0.75rem', border: '1px solid rgba(255,255,255,0.06)' }}>
                            <table style={{ width: '100%', whiteSpace: 'nowrap', borderCollapse: 'collapse', fontSize: '0.82rem' }}>
                                <thead>
                                    <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.07)', background: 'rgba(0,0,0,0.2)' }}>
                                        {(en ? ['Class', 'Start (UTC)', 'Peak', 'End', 'Region', 'Impact'] : ['Classe', 'Début (UTC)', 'Pic', 'Fin', 'Région', 'Impact']).map(h => (
                                            <th key={h} style={{ padding: '0.75rem 1rem', textAlign: 'left', color: 'var(--text-muted)', fontWeight: 600, fontSize: '0.75rem', letterSpacing: '0.03em' }}>{h}</th>
                                        ))}
                                    </tr>
                                </thead>
                                <tbody>
                                    {flares.slice(0, 15).map((f, i) => {
                                        const color = getFlareColor(f.classType || '')
                                        return (
                                            <tr key={i} style={{ borderBottom: i < flares.length - 1 ? '1px solid rgba(255,255,255,0.04)' : 'none' }}>
                                                <td style={{ padding: '0.7rem 1rem' }}>
                                                    <span style={{
                                                        color, fontWeight: 800, fontFamily: 'var(--font-display)', fontSize: '0.9rem',
                                                        padding: '2px 10px', borderRadius: 999,
                                                        background: `${color}12`, border: `1px solid ${color}30`,
                                                    }}>{f.classType || '—'}</span>
                                                </td>
                                                <td style={{ padding: '0.7rem 1rem', color: 'var(--text)', fontVariantNumeric: 'tabular-nums', fontSize: '0.78rem' }}>
                                                    {f.beginTime?.slice(0, 16).replace('T', ' ') || '—'}
                                                </td>
                                                <td style={{ padding: '0.7rem 1rem', color: 'var(--text-muted)', fontVariantNumeric: 'tabular-nums', fontSize: '0.78rem' }}>
                                                    {f.peakTime?.slice(11, 16) || '—'}
                                                </td>
                                                <td style={{ padding: '0.7rem 1rem', color: 'var(--text-muted)', fontVariantNumeric: 'tabular-nums', fontSize: '0.78rem' }}>
                                                    {f.endTime?.slice(11, 16) || '—'}
                                                </td>
                                                <td style={{ padding: '0.7rem 1rem', color: 'var(--text-muted)', fontSize: '0.78rem' }}>
                                                    {f.sourceLocation || '—'}
                                                </td>
                                                <td style={{ padding: '0.7rem 1rem' }}>
                                                    <span style={{ color, fontSize: '0.75rem', fontWeight: 500 }}>{getFlareDesc(f.classType || '', en)}</span>
                                                </td>
                                            </tr>
                                        )
                                    })}
                                </tbody>
                            </table>
                        </div>
                    </>
                )}
            </div>
        </>
    )
}
