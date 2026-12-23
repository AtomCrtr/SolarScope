'use client'

import { usePathname } from 'next/navigation'
import { useEffect } from 'react'

const enabled = () => process.env.NODE_ENV === 'production' && 'serviceWorker' in navigator

export default function ServiceWorkerRegistration() {
  const pathname = usePathname()

  useEffect(() => {
    if (!enabled()) return

    const version = encodeURIComponent(process.env.NEXT_PUBLIC_BUILD_ID || 'dev')
    navigator.serviceWorker.register(`/sw.js?v=${version}`, { scope: '/' }).catch(() => {
      // The website remains fully usable when installation is unavailable.
    })
  }, [])

  // Following a link never requests the page's HTML, and the first page loads before the worker
  // exists: the worker has to be told which pages to keep for offline reading.
  useEffect(() => {
    if (!enabled() || !pathname) return

    const timer = window.setTimeout(() => {
      const assets = performance.getEntriesByType('resource')
        .map(entry => entry.name)
        .filter(name => name.startsWith(`${window.location.origin}/_next/static/`))
      navigator.serviceWorker.ready
        .then(registration => registration.active?.postMessage({ type: 'keep-offline', urls: [pathname, ...assets] }))
        .catch(() => {})
    }, 1_500)
    return () => window.clearTimeout(timer)
  }, [pathname])

  return null
}
