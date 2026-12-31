export interface Project {
  title: string
  /** Kind of company and how the founder worked there, without naming it. */
  context: string
  work: string
  result?: { headline: string; detail: string }
}

export const consultancyProjects: Project[] = [
  {
    title: 'Contratação de funcionários',
    context: 'Para uma grande empresa',
    work: 'Pedido de contratação automatizado, da solicitação à admissão, com um painel para o RH acompanhar cada vaga'
  },
  {
    title: 'E-mails de admissão e registro de viagens',
    context: 'Para outra organização',
    work: 'Automação dos e-mails do time de Gente na admissão e na integração, e do registro de viagens',
    result: { headline: 'Envio automático', detail: 'na maior parte dos e-mails' }
  },
  {
    title: 'Folha e orçamento',
    context: 'Para uma grande empresa',
    work: 'Um aplicativo para folha de pagamento, previsão de custos e orçamento, no lugar de planilhas'
  },
  {
    title: 'Documentação para desenvolvedores',
    context: 'Para uma grande empresa',
    work: 'Padrão de documentação para os desenvolvedores e um portal que reúne tudo num só lugar'
  }
]

export const inHouseProjects: Project[] = [
  {
    title: 'Gestão da empresa',
    context: 'Como funcionário',
    work: 'Sistema de gestão com vários módulos, entre eles RH, CRM, vendas e estoque',
    result: { headline: 'Equipamentos rastreáveis', detail: 'dentro do sistema' }
  },
  {
    title: 'Migração de uma aplicação',
    context: 'Na equipe de outra empresa',
    work: 'Desenvolvimento e migração de uma aplicação da empresa'
  }
]

export const projectStack =
  'Tecnologias usadas nesses projetos: Next.js, Nest.js, PHP, MySQL, Redis, Databricks, Greenhouse, Notion, Claude e OpenAI.'
