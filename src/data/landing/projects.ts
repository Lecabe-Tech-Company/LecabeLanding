export interface Project {
  client: string
  period: string
  work: string
  result?: { headline: string; detail: string }
}

export const consultancyProjects: Project[] = [
  {
    client: 'AB InBev, Zé Delivery',
    period: 'fev a ago de 2026',
    work: 'Pedido de contratação automatizado, da solicitação à admissão, com um painel para o RH acompanhar cada vaga',
    result: {
      headline: 'De 30 para 100',
      detail:
        'contratações por mês, no mês seguinte ao lançamento. O total também depende de quantas vagas a empresa abriu.'
    }
  },
  {
    client: 'Instituto Sonho Grande',
    period: 'desde nov de 2026',
    work: 'Automação dos e-mails do time de Gente na admissão e na integração, e do registro de viagens',
    result: { headline: '70% ou mais', detail: 'dos e-mails enviados de forma automática' }
  },
  {
    client: 'AB InBev, ZBB (orçamento base zero)',
    period: 'set e out de 2026',
    work: 'Um aplicativo para folha de pagamento, previsão de custos e orçamento, no lugar de planilhas'
  },
  {
    client: 'AB InBev, BEES',
    period: 'jun a dez de 2025',
    work: 'Padrão de documentação para os desenvolvedores e um portal que reúne tudo num só lugar'
  }
]

export const inHouseProjects: Project[] = [
  {
    client: 'GAG Reciclagem de Eletrônicos',
    period: 'Como funcionário, mai de 2022 a fev de 2024',
    work: 'Sistema de gestão com cerca de nove módulos, entre eles RH, CRM, vendas e estoque',
    result: { headline: '100%', detail: 'dos equipamentos rastreáveis' }
  },
  {
    client: 'B1, Ecossistema Eduz',
    period: 'mar de 2024 a mar de 2026',
    work: 'Desenvolvimento e migração da aplicação do Z2Pay'
  }
]

export const projectStack =
  'Tecnologias usadas nesses projetos: Next.js, Nest.js, PHP, MySQL, Redis, Databricks, Greenhouse, Notion, Claude e OpenAI.'
