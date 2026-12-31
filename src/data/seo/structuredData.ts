import { contact } from '@/data/landing/contact'
import { pageUrl, type StructuredData } from '@/utils/pageHead'

export const ORGANIZATION_ID = pageUrl('/#org')

export const organization: StructuredData = {
  '@type': 'Organization',
  '@id': ORGANIZATION_ID,
  name: 'Lecabe Tech',
  url: pageUrl('/'),
  logo: pageUrl('/assets/logos/simbolo-gradient.png'),
  email: contact.email,
  telephone: '+55-11-99413-2821',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Aguaí',
    addressRegion: 'SP',
    addressCountry: 'BR'
  },
  areaServed: 'BR',
  sameAs: [contact.companyLinkedin, contact.companyInstagram]
}

/** Path from the home page to the current one, in the order a visitor would walk it. */
export const breadcrumbList = (steps: { name: string; path: string }[]): StructuredData => ({
  '@type': 'BreadcrumbList',
  itemListElement: steps.map(({ name, path }, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    name,
    item: pageUrl(path)
  }))
})

interface ServiceDescription {
  name: string
  description?: string
  path?: string
}

export const service = ({ name, description, path }: ServiceDescription): StructuredData => ({
  '@type': 'Service',
  name,
  serviceType: name,
  areaServed: 'BR',
  provider: { '@id': ORGANIZATION_ID },
  ...(description && { description }),
  ...(path && { url: pageUrl(path) })
})
