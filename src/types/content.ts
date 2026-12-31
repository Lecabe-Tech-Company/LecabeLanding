/** A short text under its own title: a stage, a card, a commitment. */
export interface TitledText {
  title: string
  text: string
}

/** What links, breadcrumbs and search engines need to know about a page written only in Portuguese. */
export interface PageSummary {
  path: string
  /** Short name used in links and in the breadcrumb. */
  name: string
  title: string
  description: string
}

export interface PageLink {
  label: string
  to: string
}
