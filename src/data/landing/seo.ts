import type { PageHead } from '@/utils/pageHead'
import { SITE_URL } from '@/utils/pageHead'
import { contact } from './contact'
import { landingFaq } from './faq'

const ORGANIZATION_ID = `${SITE_URL}/#org`

const organization = {
  '@type': 'Organization',
  '@id': ORGANIZATION_ID,
  name: 'Lecabe Tech',
  url: `${SITE_URL}/`,
  logo: `${SITE_URL}/assets/logos/simbolo-gradient.png`,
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

export const homeHead: PageHead = {
  path: '/',
  title: 'Automação de processos administrativos, com ou sem IA | Lecabe',
  description:
    'A Lecabe automatiza processos administrativos de pequenas e médias empresas, com ou sem IA. Comece por um processo.',
  structuredData: [
    organization,
    {
      '@type': 'WebSite',
      url: `${SITE_URL}/`,
      name: 'Lecabe',
      inLanguage: 'pt-BR',
      publisher: { '@id': ORGANIZATION_ID }
    },
    {
      '@type': 'Service',
      name: 'Automação de processos administrativos',
      serviceType: 'Automação de processos administrativos',
      areaServed: 'BR',
      provider: { '@id': ORGANIZATION_ID }
    },
    {
      // Mirrors the questions rendered on the page, as search engines require.
      '@type': 'FAQPage',
      mainEntity: landingFaq.map(({ question, answer }) => ({
        '@type': 'Question',
        name: question,
        acceptedAnswer: { '@type': 'Answer', text: answer }
      }))
    }
  ]
}

export const projectsHead: PageHead = {
  path: '/projetos',
  title: 'Projetos do fundador em automação e sistemas | Lecabe',
  description:
    'Projetos de Patrick Grilanda, fundador da Lecabe, em empresas como AB InBev, Instituto Sonho Grande e GAG Reciclagem de Eletrônicos.',
  structuredData: [
    organization,
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Início', item: `${SITE_URL}/` },
        { '@type': 'ListItem', position: 2, name: 'Projetos', item: `${SITE_URL}/projetos` }
      ]
    }
  ]
}
