import { breadcrumbList, organization, ORGANIZATION_ID, service } from '@/data/seo/structuredData'
import { pageUrl, SITE_NAME, type PageHead } from '@/utils/pageHead'
import { landingFaq } from './faq'

export const homeHead: PageHead = {
  path: '/',
  title: 'Automação de processos administrativos, com ou sem IA | Lecabe',
  description:
    'A Lecabe automatiza processos administrativos de pequenas e médias empresas, com ou sem IA. Comece por um processo.',
  structuredData: [
    organization,
    {
      '@type': 'WebSite',
      url: pageUrl('/'),
      name: SITE_NAME,
      inLanguage: 'pt-BR',
      publisher: { '@id': ORGANIZATION_ID }
    },
    service({ name: 'Automação de processos administrativos' }),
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
    'Projetos de Patrick Grilanda, fundador da Lecabe: contratação de funcionários, folha de pagamento e orçamento, e-mails de admissão e gestão de estoque e vendas.',
  structuredData: [
    organization,
    breadcrumbList([
      { name: 'Início', path: '/' },
      { name: 'Projetos', path: '/projetos' }
    ])
  ]
}
