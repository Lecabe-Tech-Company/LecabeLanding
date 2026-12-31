import { textPages } from '@/data/texts'
import type { PageLink } from '@/types/content'

/** Anchors of the landing sections. Changing one here changes the menu, the links and the section id. */
export const sectionIds = {
  top: 'topo',
  content: 'conteudo',
  cases: 'cases',
  calculator: 'calculadora',
  result: 'resultado',
  howWeWork: 'como-trabalhamos',
  faq: 'duvidas',
  contact: 'contato'
} as const

export const sectionLink = (id: string): string => `/#${id}`

export const mainNavigation: PageLink[] = [
  { label: 'Cases', to: sectionLink(sectionIds.cases) },
  { label: 'Calculadora de horas', to: sectionLink(sectionIds.calculator) },
  { label: 'Como trabalhamos', to: sectionLink(sectionIds.howWeWork) },
  { label: 'Dúvidas', to: sectionLink(sectionIds.faq) }
]

/** Shown with the accessibility symbol, so it stays apart from the other footer links. */
export const accessibilityLink: PageLink = {
  label: textPages.accessibility.name,
  to: textPages.accessibility.path
}

export const footerNavigation: PageLink[] = [
  { label: 'Serviços', to: '/servicos' },
  { label: 'Empresa', to: '/empresa' },
  { label: 'Política de privacidade', to: '/politica-de-privacidade' },
  { label: 'Termos de serviço', to: '/termos-de-servico' }
]
