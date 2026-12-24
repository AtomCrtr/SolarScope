import type { ReactNode } from 'react'
import { frenchNonBreakingSpaces } from '@/lib/content/typography'
import MissionPatch, { type PatchName } from '@/components/learning/MissionPatch'

type PageHeaderProps = {
  title: string
  subtitle: ReactNode
  patch: PatchName
}

/** Shared page opening: the title on the left, the mission patch on the right. */
export default function PageHeader({ title, subtitle, patch }: PageHeaderProps) {
  return (
    <header className="page-header">
      <h1 className="page-title">{frenchNonBreakingSpaces(title)}</h1>
      <p className="page-subtitle">{typeof subtitle === 'string' ? frenchNonBreakingSpaces(subtitle) : subtitle}</p>
      <MissionPatch name={patch} className="page-patch" />
    </header>
  )
}
