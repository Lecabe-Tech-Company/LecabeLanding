export interface NavigationLink {
  label: string
  to: string
}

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

export const mainNavigation: NavigationLink[] = [
  { label: 'Cases', to: sectionLink(sectionIds.cases) },
  { label: 'Calculadora de horas', to: sectionLink(sectionIds.calculator) },
  { label: 'Como trabalhamos', to: sectionLink(sectionIds.howWeWork) },
  { label: 'Dúvidas', to: sectionLink(sectionIds.faq) }
]

export const footerNavigation: NavigationLink[] = [
  { label: 'Serviços', to: '/servicos' },
  { label: 'Empresa', to: '/empresa' },
  { label: 'Política de privacidade', to: '/politica-de-privacidade' },
  { label: 'Termos de serviço', to: '/termos-de-servico' }
]
