import { contact } from '@/data/landing/contact'
import type { PageSummary } from '@/types/content'
import type { ServiceId } from '@/types/service'
import { pageUrl, SITE_NAME, type PageHeadSource, type Translate } from '@/utils/pageHead'
import { breadcrumbList, organization, ORGANIZATION_ID, service } from './structuredData'

/**
 * Title and description of a translated page, read from `<messages>.meta` in the locale files.
 * The brand is added here because vue-i18n reads a literal `|` as the plural separator.
 */
const describe = (translate: Translate, messages: string) => ({
  title: `${translate(`${messages}.meta.title`)} | ${SITE_NAME}`,
  description: translate(`${messages}.meta.description`)
})

const home = (translate: Translate) => ({ name: translate('breadcrumb.home'), path: '/' })

/** Page right under the home page. `label` is the message with its name in the breadcrumb. */
export const topLevelHead =
  (path: string, messages: string, label: string): PageHeadSource =>
  translate => ({
    ...describe(translate, messages),
    path,
    structuredData: [organization, breadcrumbList([home(translate), { name: translate(label), path }])]
  })

export const companyPageHead =
  (path: string, page: 'about' | 'team' | 'culture' | 'careers'): PageHeadSource =>
  translate => ({
    ...describe(translate, `companyPages.${page}`),
    path,
    structuredData: [
      organization,
      breadcrumbList([
        home(translate),
        { name: translate('nav.company'), path: '/empresa' },
        { name: translate(`megamenu.company.items.${page}.title`), path }
      ])
    ]
  })

export const servicePageHead =
  (path: string, id: ServiceId): PageHeadSource =>
  translate => {
    const name = translate(`megamenu.services.items.${id}.title`)
    const { title, description } = describe(translate, `servicesPages.${id}`)
    return {
      title,
      description,
      path,
      structuredData: [
        organization,
        service({ name, description, path }),
        breadcrumbList([
          home(translate),
          { name: translate('nav.services'), path: '/servicos' },
          { name, path }
        ])
      ]
    }
  }

/** Names the person behind the company, so search and answer engines can connect the two. */
export const founderHead: PageHeadSource = translate => {
  const path = '/empresa/fundador'
  const personId = pageUrl(`${path}#person`)
  const { title, description } = describe(translate, 'companyPages.founder')
  return {
    title,
    description,
    path,
    type: 'profile',
    structuredData: [
      organization,
      {
        '@type': 'ProfilePage',
        url: pageUrl(path),
        name: title,
        description,
        mainEntity: { '@id': personId }
      },
      {
        '@type': 'Person',
        '@id': personId,
        name: translate('companyPages.founder.hero.name'),
        jobTitle: translate('companyPages.founder.hero.role'),
        description,
        url: pageUrl(path),
        sameAs: [contact.founderLinkedin],
        worksFor: { '@id': ORGANIZATION_ID },
        alumniOf: ['fiap', 'anhanguera'].map(school => ({
          '@type': 'EducationalOrganization',
          name: translate(`companyPages.founder.education.items.${school}.school`)
        }))
      },
      breadcrumbList([
        home(translate),
        { name: translate('nav.company'), path: '/empresa' },
        { name: translate('megamenu.company.items.founder.title'), path }
      ])
    ]
  }
}

/** Pages written only in Portuguese, so their texts come from the data and not from the locales. */
export const portuguesePageHead =
  ({ path, name, title, description }: PageSummary): PageHeadSource =>
  translate => ({
    title: `${title} | ${SITE_NAME}`,
    description,
    path,
    structuredData: [organization, breadcrumbList([home(translate), { name, path }])]
  })

/** Keeps a page on the site but out of search results, e.g. while its text waits for confirmation. */
export const hiddenFromSearch =
  (source: PageHeadSource): PageHeadSource =>
  translate => ({ ...source(translate), path: undefined })

export const notFoundHead: PageHeadSource = translate => describe(translate, 'notFound')
