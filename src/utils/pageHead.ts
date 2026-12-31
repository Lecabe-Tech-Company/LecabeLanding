export const SITE_URL = 'https://www.lecabe.com.br'
export const SITE_NAME = 'Lecabe'

export type StructuredData = Record<string, unknown>

/** Everything search engines and link previews read about a page. */
export interface PageHead {
  /** Address that search engines should list. Pages without one ask to stay out of the results. */
  path?: string
  title: string
  description: string
  type?: 'website' | 'profile'
  structuredData?: StructuredData[]
}

export type Translate = (key: string) => string

/** Builds the head of a page in the language given by `translate`. */
export type PageHeadSource = (translate: Translate) => PageHead

interface HeadTag {
  tag: 'meta' | 'link' | 'script'
  attributes: Record<string, string>
  content?: string
}

/** Marks the tags that belong to the current page, so they leave together with it. */
const PAGE_TAG = 'data-page-head'

export const pageUrl = (path: string): string => `${SITE_URL}${path}`

const meta = (key: 'name' | 'property', name: string, content: string): HeadTag => ({
  tag: 'meta',
  attributes: { [key]: name, content }
})

const addressTags = (path: string | undefined): HeadTag[] =>
  path === undefined
    ? [meta('name', 'robots', 'noindex')]
    : [
        { tag: 'link', attributes: { rel: 'canonical', href: pageUrl(path) } },
        meta('property', 'og:url', pageUrl(path))
      ]

const structuredDataTags = (graph: StructuredData[] | undefined): HeadTag[] =>
  graph
    ? [
        {
          tag: 'script',
          attributes: { type: 'application/ld+json' },
          content: JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(
            /</g,
            '\\u003c'
          )
        }
      ]
    : []

const headTags = ({ path, title, description, type, structuredData }: PageHead): HeadTag[] => [
  meta('name', 'description', description),
  ...addressTags(path),
  meta('property', 'og:site_name', SITE_NAME),
  meta('property', 'og:type', type ?? 'website'),
  meta('property', 'og:title', title),
  meta('property', 'og:description', description),
  meta('name', 'twitter:card', 'summary_large_image'),
  meta('name', 'twitter:title', title),
  meta('name', 'twitter:description', description),
  ...structuredDataTags(structuredData)
]

/** Replaces the head of the open document with the one of the current page. */
export const applyPageHead = (head: PageHead): void => {
  document.title = head.title
  document.head.querySelectorAll(`[${PAGE_TAG}]`).forEach(element => element.remove())

  const elements = headTags(head).map(({ tag, attributes, content }) => {
    const element = document.createElement(tag)
    element.setAttribute(PAGE_TAG, '')
    Object.entries(attributes).forEach(([name, value]) => element.setAttribute(name, value))
    if (content) element.textContent = content
    return element
  })
  document.head.append(...elements)
}

const escapeHtml = (value: string): string =>
  value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

/** The same head as HTML, for pages written at build time. */
export const renderPageHead = (head: PageHead): string => {
  const tags = headTags(head).map(({ tag, attributes, content }) => {
    const pairs = Object.entries(attributes).map(([name, value]) => `${name}="${escapeHtml(value)}"`)
    const opening = `<${tag} ${PAGE_TAG} ${pairs.join(' ')}>`
    return content ? `${opening}${content}</${tag}>` : opening
  })
  return [`<title>${escapeHtml(head.title)}</title>`, ...tags].join('\n    ')
}
