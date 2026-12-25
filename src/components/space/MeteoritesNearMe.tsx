'use client'

import { useState } from 'react'
import { useSiteLocale } from '@/components/layout/LanguageToggle'
import SpaceIcon from '@/components/ui/SpaceIcon'
import { massLabel, meteoriteStory, METEORITES, nearestMeteorites } from '@/lib/content/meteorite-catalogue'

const COPY = {
  fr: {
    title: 'Quelle météorite est tombée près de chez toi ?',
    intro: `Utilise ta position pour trouver les plus proches parmi les ${METEORITES.length} de la carte. Le calcul se fait sur ton appareil : ta position n’est envoyée à personne.`,
    locating: 'Recherche de ta position…', find: 'Chercher autour de moi',
    denied: 'Sans ta position, impossible de chercher autour de toi. Tu peux explorer la carte du monde.',
    closest: 'Les plus proches de toi sur cette carte :', distance: 'Distance', mass: 'Masse',
    note: 'Il existe des dizaines de milliers d’autres météorites. Une autre a peut-être été trouvée encore plus près !',
  },
  en: {
    title: 'Which meteorite fell near you?',
    intro: `Use your position to find the closest among the ${METEORITES.length} on the map. The calculation runs on your device: your position is not sent to anyone.`,
    locating: 'Finding your position…', find: 'Search around me',
    denied: 'Without your position, we cannot search around you. You can explore the world map.',
    closest: 'The closest to you on this map:', distance: 'Distance', mass: 'Mass',
    note: 'There are tens of thousands of other meteorites. Another one may have been found even closer!',
  },
}

export default function MeteoritesNearMe() {
  const locale = useSiteLocale()
  const copy = COPY[locale]
  const [near, setNear] = useState<ReturnType<typeof nearestMeteorites> | null>(null)
  const [state, setState] = useState<'idle' | 'locating' | 'denied'>('idle')

  // The position is only requested when the child presses the button, and stays in the browser.
  const findNearMe = () => {
    if (!navigator.geolocation) {
      setState('denied')
      return
    }
    setState('locating')
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        setNear(nearestMeteorites(coords.latitude, coords.longitude))
        setState('idle')
      },
      () => setState('denied'),
      { timeout: 10_000, maximumAge: 600_000 },
    )
  }

  return (
    <section className="card meteorite-near" aria-labelledby="meteorite-near-title">
      <h2 id="meteorite-near-title" className="section-title">{copy.title}</h2>

      {!near && (
        <div className="meteorite-near-cta">
          <p>{copy.intro}</p>
          <button type="button" className="btn-primary" onClick={findNearMe} disabled={state === 'locating'}>
            <SpaceIcon name="compass" size={18} />
            {state === 'locating' ? copy.locating : copy.find}
          </button>
          {state === 'denied' && <p className="meteorite-near-error" role="status">{copy.denied}</p>}
        </div>
      )}

      <div aria-live="polite">
        {near && (
          <div className="meteorite-near-results">
            <p>{copy.closest}</p>
            <ul className="exo-list">
              {near.map(item => (
                <li key={item.en} className="exo-row">
                  <div>
                    <strong>{item[locale]}</strong>
                    <span>{meteoriteStory(item, locale)}</span>
                  </div>
                  <dl>
                    <div><dt>{copy.distance}</dt><dd>{item.km.toLocaleString(locale === 'en' ? 'en-GB' : 'fr-FR')} km</dd></div>
                    {item.massG !== null && <div><dt>{copy.mass}</dt><dd>{massLabel(item.massG, locale)}</dd></div>}
                  </dl>
                </li>
              ))}
            </ul>
            <p className="exo-note">{copy.note}</p>
          </div>
        )}
      </div>
    </section>
  )
}
