'use client'

import { useMemo, useState } from 'react'
import SpaceIcon, { type SpaceIconName } from '@/components/ui/SpaceIcon'

import KidsGuide from '@/components/learning/KidsGuide'
import PageHeader from '@/components/layout/PageHeader'
import MetricGrid from '@/components/space/MetricGrid'
import MeteoritesNearMe from '@/components/space/MeteoritesNearMe'
import { useSiteLocale } from '@/components/layout/LanguageToggle'
import { massLabel, meteoriteStory, METEORITES, type Meteorite, type MeteoriteFamily } from '@/lib/content/meteorite-catalogue'

const FAMILIES: { id: MeteoriteFamily; color: string; icon: SpaceIconName }[] = [
    { id: 'stone', color: '#fb923c', icon: 'asteroid' },
    { id: 'iron', color: '#dbe4f3', icon: 'scale' },
    { id: 'mixed', color: '#34d399', icon: 'meteorite' },
    { id: 'space', color: '#f472b6', icon: 'moon-stars' },
]
const COLOR = Object.fromEntries(FAMILIES.map(family => [family.id, family.color])) as Record<MeteoriteFamily, string>

const COPY = {
    fr: {
        numbers: 'fr-FR',
        title: 'Carte des météorites', subtitle: 'Chaque point montre une pierre venue de l’espace et retrouvée sur Terre.',
        statsTitle: 'La carte en chiffres', statsLabel: 'Chiffres clés des météorites',
        located: 'météorites sur la carte', falling: 'vues en train de tomber', far: 'venues de la Lune ou de Mars', heaviest: (name: string) => `la plus lourde de la carte : ${name}`,
        filter: 'Choisis une famille', all: 'Toutes',
        mapTitle: 'Où les a-t-on trouvées ?', mapHint: 'Touche un point pour découvrir sa météorite.', mapLabel: (n: number) => `Carte du monde avec ${n} météorites. La liste complète se trouve plus bas.`,
        equator: 'Équateur', north: 'Pôle Nord', south: 'Pôle Sud',
        listTitle: 'La liste des météorites', search: 'Rechercher un nom…', searchLabel: 'Rechercher une météorite par son nom', listLabel: 'Liste des météorites', empty: 'Aucune météorite ne porte ce nom.',
        familiesTitle: 'Quatre grandes familles',
        families: {
            stone: ['En pierre', 'Les plus communes. Beaucoup ont à peine changé depuis la naissance du Système solaire, il y a 4,6 milliards d’années.'],
            iron: ['En fer', 'Du fer et du nickel, qui viennent souvent du cœur d’astéroïdes brisés.'],
            mixed: ['En pierre et en fer', 'Un mélange rare. Certaines contiennent de beaux cristaux verts.'],
            space: ['De la Lune ou de Mars', 'Des morceaux arrachés à la Lune ou à Mars par un choc, puis tombés sur la Terre.'],
        },
        source: ['D’où viennent ces données ?', 'Nous n’avons gardé que les météorites dont la position concorde dans deux bases ouvertes : ', ' et ', ' (d’après Wikipédia). La masse n’est donnée que si nous avons pu la recouper.'],
    },
    en: {
        numbers: 'en-GB',
        title: 'Meteorite map', subtitle: 'Each dot shows a stone that came from space and was found on Earth.',
        statsTitle: 'The map in numbers', statsLabel: 'Key figures about meteorites',
        located: 'meteorites on the map', falling: 'seen falling', far: 'came from the Moon or Mars', heaviest: (name: string) => `the heaviest on the map: ${name}`,
        filter: 'Choose a family', all: 'All',
        mapTitle: 'Where were they found?', mapHint: 'Tap a dot to discover its meteorite.', mapLabel: (n: number) => `World map with ${n} meteorites. The full list is further down.`,
        equator: 'Equator', north: 'North Pole', south: 'South Pole',
        listTitle: 'The list of meteorites', search: 'Search for a name…', searchLabel: 'Search for a meteorite by name', listLabel: 'List of meteorites', empty: 'No meteorite has this name.',
        familiesTitle: 'Four main families',
        families: {
            stone: ['Made of stone', 'The most common. Many have barely changed since the Solar System was born, 4.6 billion years ago.'],
            iron: ['Made of iron', 'Iron and nickel, which often come from the core of broken asteroids.'],
            mixed: ['Stone and iron', 'A rare mix. Some contain beautiful green crystals.'],
            space: ['From the Moon or Mars', 'Pieces knocked off the Moon or Mars by an impact, which then fell to Earth.'],
        },
        source: ['Where does this data come from?', 'We kept only the meteorites whose position matches in two open databases: ', ' and ', ' (based on Wikipedia). A mass is given only when we could cross-check it.'],
    },
}

const W = 900
const H = 450
/** Equirectangular projection, like the picture of the Earth behind the dots. */
const project = ({ lat, lon }: Meteorite) => ({ x: ((lon + 180) / 360) * W, y: ((90 - lat) / 180) * H })

/** Puts the card on the side of the dot that has the most room, so it never leaves the map. */
function tooltipPlace(meteorite: Meteorite): React.CSSProperties {
    const dot = project(meteorite)
    const x = (dot.x / W) * 100
    const y = (dot.y / H) * 100
    return {
        ...(x < 50 ? { left: `calc(${x}% + 12px)` } : { right: `calc(${100 - x}% + 12px)` }),
        ...(y < 50 ? { top: `${y}%` } : { bottom: `${100 - y}%` }),
    }
}

/** A finger is wider than a dot: a tap picks the closest one, within about 28 px. */
function closestTo(event: React.MouseEvent<SVGSVGElement>, meteorites: Meteorite[]): Meteorite | null {
    const frame = event.currentTarget.getBoundingClientRect()
    let best: Meteorite | null = null
    let bestDistance = 28
    for (const meteorite of meteorites) {
        const dot = project(meteorite)
        const distance = Math.hypot(frame.left + (dot.x / W) * frame.width - event.clientX, frame.top + (dot.y / H) * frame.height - event.clientY)
        if (distance < bestDistance) { best = meteorite; bestDistance = distance }
    }
    return best
}

const withoutAccents = (text: string) => text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/ł/gi, 'l').toLowerCase()

export default function MeteoritesPage() {
    const locale = useSiteLocale()
    const t = COPY[locale]
    const [family, setFamily] = useState<MeteoriteFamily | 'all'>('all')
    const [selected, setSelected] = useState<Meteorite | null>(null)
    const [search, setSearch] = useState('')

    const shown = useMemo(() => METEORITES.filter(meteorite => family === 'all' || meteorite.family === family), [family])
    const listed = useMemo(() => shown
        .filter(meteorite => withoutAccents(`${meteorite.fr} ${meteorite.en}`).includes(withoutAccents(search.trim())))
        .sort((a, b) => a[locale].localeCompare(b[locale], locale)), [shown, search, locale])
    const heaviest = useMemo(() => METEORITES.reduce((best, meteorite) => ((meteorite.massG ?? 0) > (best.massG ?? 0) ? meteorite : best)), [])
    const count = (id: MeteoriteFamily) => METEORITES.filter(meteorite => meteorite.family === id).length

    return (
        <div className="container" style={{ paddingTop: '3rem', paddingBottom: '6rem' }}>

            <PageHeader title={t.title} subtitle={t.subtitle} patch="meteorites" />

            <KidsGuide topic="meteorites" />

            <section className="card meteorite-map-card" aria-labelledby="meteorite-map-title">
                <header className="meteorite-map-intro">
                    <h2 id="meteorite-map-title" className="section-title">{t.mapTitle}</h2>
                    <p>{t.mapHint}</p>
                    {/* The buttons are also the colour key of the map. */}
                    <div className="meteorite-families" role="group" aria-label={t.filter}>
                        <button type="button" aria-pressed={family === 'all'} onClick={() => { setFamily('all'); setSelected(null) }}>{t.all} <small>{METEORITES.length}</small></button>
                        {FAMILIES.map(({ id, color }) => (
                            <button key={id} type="button" aria-pressed={family === id} onClick={() => { setFamily(id); setSelected(null) }}>
                                <span className="meteorite-class-dot" style={{ background: color }} />{t.families[id][0]} <small>{count(id)}</small>
                            </button>
                        ))}
                    </div>
                </header>
                <div className="meteorite-map">
                    <svg role="img" aria-label={t.mapLabel(shown.length)} viewBox={`0 0 ${W} ${H}`} width="100%" onClick={event => setSelected(closestTo(event, shown))}>
                        <rect width={W} height={H} fill="#050520" />
                        <image href="/textures/earth.jpg" width={W} height={H} preserveAspectRatio="none" className="meteorite-map-earth" />
                        <line x1={0} y1={H / 2} x2={W} y2={H / 2} stroke="rgba(255,255,255,0.35)" strokeWidth="1" strokeDasharray="4 5" />
                        {[{ y: 0, at: 'top', label: t.north }, { y: H / 2, at: 'middle', label: t.equator }, { y: H, at: 'bottom', label: t.south }].map(l => (
                            <text key={l.at} className={`meteorite-map-label is-${l.at}`} x={10} y={l.y} aria-hidden="true">{l.label}</text>
                        ))}
                        {shown.map(meteorite => {
                            const { x, y } = project(meteorite)
                            return (
                                <circle key={meteorite.en} cx={x} cy={y} r={4.5} fill={COLOR[meteorite.family]}
                                    className={selected === meteorite ? 'meteorite-dot is-active' : 'meteorite-dot'}
                                    onMouseEnter={() => setSelected(meteorite)} />
                            )
                        })}
                    </svg>
                    {selected && (
                        <div className="meteorite-map-tip" style={tooltipPlace(selected)}>
                            <strong>{selected[locale]}</strong>
                            <span>{meteoriteStory(selected, locale)}</span>
                            <span>{t.families[selected.family][0]}{selected.massG !== null && `, ${massLabel(selected.massG, locale)}`}</span>
                        </div>
                    )}
                </div>
            </section>

            <MeteoritesNearMe />

            <section className="meteorite-stats-section" aria-labelledby="meteorite-stats-title">
                <h2 id="meteorite-stats-title" className="section-title">{t.statsTitle}</h2>
                <MetricGrid
                    ariaLabel={t.statsLabel}
                    className="meteorite-metrics"
                    items={[
                        { icon: 'globe', value: METEORITES.length.toLocaleString(t.numbers), label: t.located, color: '#fdba74' },
                        { icon: 'meteorite', value: METEORITES.filter(meteorite => meteorite.fell).length.toLocaleString(t.numbers), label: t.falling, color: '#fdba74' },
                        { icon: 'moon-stars', value: String(count('space')), label: t.far, color: '#fdba74' },
                        { icon: 'scale', value: massLabel(heaviest.massG ?? 0, locale), label: t.heaviest(heaviest[locale]), color: '#fdba74' },
                    ]}
                />
            </section>

            <section className="meteorite-insights-grid">
                <article className="card meteorite-ranking-card" aria-labelledby="meteorite-list-title">
                    <h2 id="meteorite-list-title" className="section-title">{t.listTitle}</h2>
                    <div className="meteorite-search">
                        <span aria-hidden="true">⌕</span>
                        <input type="text" value={search} onChange={event => setSearch(event.target.value)} placeholder={t.search} aria-label={t.searchLabel} />
                    </div>
                    <div className="meteorite-ranking-list" tabIndex={0} role="region" aria-label={t.listLabel}>
                        {listed.length === 0 && <p className="meteorite-list-empty">{t.empty}</p>}
                        {listed.map(meteorite => (
                            <div className="meteorite-ranking-row" key={meteorite.en}>
                                <span className="meteorite-class-dot" style={{ background: COLOR[meteorite.family] }} />
                                <div>
                                    <strong>{meteorite[locale]}</strong>
                                    <small>{meteoriteStory(meteorite, locale)}</small>
                                </div>
                                {meteorite.massG !== null && <span className="meteorite-ranking-mass">{massLabel(meteorite.massG, locale)}</span>}
                            </div>
                        ))}
                    </div>
                </article>

                <article className="card meteorite-classes-card" aria-labelledby="meteorite-families-title">
                    <h2 id="meteorite-families-title" className="section-title">{t.familiesTitle}</h2>
                    <div className="meteorite-type-grid">
                        {FAMILIES.map(({ id, color, icon }) => (
                            <div key={id}>
                                <span style={{ color }}><SpaceIcon name={icon} size={24} /></span>
                                <strong>{t.families[id][0]}</strong>
                                <p>{t.families[id][1]}</p>
                            </div>
                        ))}
                    </div>
                    <h3 className="meteorite-source-title">{t.source[0]}</h3>
                    <p className="exo-note">
                        {t.source[1]}<a href="https://www.wikidata.org/wiki/Q60186" target="_blank" rel="noopener noreferrer">Wikidata ↗</a>{t.source[2]}<a href="https://www.dbpedia.org/" target="_blank" rel="noopener noreferrer">DBpedia ↗</a>{t.source[3]}
                    </p>
                </article>
            </section>
        </div>
    )
}
