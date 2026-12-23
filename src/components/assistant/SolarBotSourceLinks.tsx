'use client'

import type { SolarBotSource } from '@/lib/content/solarbot-sources'
import { useSiteLocale } from '@/components/layout/LanguageToggle'

export default function SolarBotSourceLinks({ sources, compact = false }: { sources?: SolarBotSource[]; compact?: boolean }) {
  const en = useSiteLocale() === 'en'
  if (!sources?.length) return null

  return (
    <aside className={compact ? 'solarbot-sources is-compact' : 'solarbot-sources'} aria-label={en ? 'Official references for this answer' : 'Repères officiels associés à la réponse'}>
      <strong>{en ? 'Official references' : 'Repères officiels (en anglais)'}</strong>
      <ul>
        {sources.map((source, index) => (
          <li key={source.href}>
            <a href={source.href} target="_blank" rel="noopener noreferrer">
              [{index + 1}] {source.label}<span aria-hidden="true"> ↗</span>
            </a>
          </li>
        ))}
      </ul>
    </aside>
  )
}
