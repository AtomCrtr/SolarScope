/**
 * Names of the sources reported down by /api/health. The endpoint answers 200 as long as
 * the site stays usable, so its HTTP status alone hides a single broken source.
 * @param {unknown} payload
 * @returns {string[]}
 */
export function unhealthySources(payload) {
  const sources = payload && typeof payload === 'object' && 'sources' in payload ? payload.sources : null
  if (!sources || typeof sources !== 'object') return ['health']
  return Object.entries(sources).filter(([, available]) => available !== true).map(([name]) => name)
}
