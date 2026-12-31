export const SITE_URL = 'https://www.lecabe.com.br'

/** Everything search engines and link previews read about a page. */
export interface PageHead {
  path: string
  title: string
  description: string
  structuredData?: Record<string, unknown>[]
}

interface HeadTag {
  tag: 'meta' | 'link'
  /** Attribute that identifies the tag, so it is updated instead of duplicated. */
  key: string
  attributes: Record<string, string>
}

const STRUCTURED_DATA_ID = 'lecabe-page-jsonld'

/** Used by pages that do not describe themselves. */
export const defaultHead: Omit<PageHead, 'path'> = {
  title: 'Lecabe - Criando Produtos Exclusivos para Sua Empresa',
  description:
    'Empresa de software especializada em criar produtos exclusivos e personalizados para sua empresa. Desenvolvimento customizado, Soluções em nuvem, IA e muito mais.'
}

const meta = (key: 'name' | 'property', name: string, content: string): HeadTag => ({
  tag: 'meta',
  key,
  attributes: { [key]: name, content }
})

const headTags = ({ path, title, description }: PageHead): HeadTag[] => {
  const url = `${SITE_URL}${path}`
  return [
    meta('name', 'description', description),
    { tag: 'link', key: 'rel', attributes: { rel: 'canonical', href: url } },
    meta('property', 'og:type', 'website'),
    meta('property', 'og:url', url),
    meta('property', 'og:title', title),
    meta('property', 'og:description', description),
    meta('name', 'twitter:card', 'summary_large_image'),
    meta('name', 'twitter:title', title),
    meta('name', 'twitter:description', description)
  ]
}

const serializeStructuredData = (graph: Record<string, unknown>[]): string =>
  JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c')

/** Keeps the head of the open document in sync with the current page. */
export const applyPageHead = (head: PageHead): void => {
  document.title = head.title

  headTags(head).forEach(({ tag, key, attributes }) => {
    const selector = `${tag}[${key}="${attributes[key]}"]`
    const element =
      document.head.querySelector(selector) ??
      document.head.appendChild(document.createElement(tag))
    Object.entries(attributes).forEach(([name, value]) => element.setAttribute(name, value))
  })

  document.getElementById(STRUCTURED_DATA_ID)?.remove()
  if (!head.structuredData) return
  const script = document.createElement('script')
  script.id = STRUCTURED_DATA_ID
  script.type = 'application/ld+json'
  script.textContent = serializeStructuredData(head.structuredData)
  document.head.appendChild(script)
}

const escapeHtml = (value: string): string =>
  value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

/** The same head as HTML, for pages written at build time. */
export const renderPageHead = (head: PageHead): string => {
  const tags = headTags(head).map(({ tag, attributes }) => {
    const pairs = Object.entries(attributes).map(([name, value]) => `${name}="${escapeHtml(value)}"`)
    return `<${tag} ${pairs.join(' ')}>`
  })
  const structuredData = head.structuredData
    ? [
        `<script id="${STRUCTURED_DATA_ID}" type="application/ld+json">${serializeStructuredData(head.structuredData)}</script>`
      ]
    : []
  return [`<title>${escapeHtml(head.title)}</title>`, ...tags, ...structuredData].join('\n    ')
}
