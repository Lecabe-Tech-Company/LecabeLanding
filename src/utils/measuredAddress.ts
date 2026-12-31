/** Tags that say where a visit came from. They are written by whoever shares the link. */
const CAMPAIGN_PARAMETERS = [
  'utm_source',
  'utm_medium',
  'utm_campaign',
  'utm_content',
  'utm_term',
  'utm_id'
]

/**
 * Address of a page as Google Analytics may receive it. Every parameter outside
 * the campaign tags stays behind, because it can hold something the visitor typed.
 */
export const measuredAddress = ({ origin, pathname, searchParams }: URL): string => {
  const address = new URL(pathname, origin)
  CAMPAIGN_PARAMETERS.forEach(name => {
    const value = searchParams.get(name)
    if (value) address.searchParams.set(name, value)
  })
  return address.href
}

/** The same page, carrying the campaign tags of the address the visit began on. */
export const withCampaignOf = (entry: URL, page: URL): URL => {
  const tagged = new URL(page)
  CAMPAIGN_PARAMETERS.forEach(name => {
    const value = entry.searchParams.get(name)
    if (value && !tagged.searchParams.has(name)) tagged.searchParams.set(name, value)
  })
  return tagged
}
