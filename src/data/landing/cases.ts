export interface CaseStudy {
  title: string
  role: string
  work: string
  result: { headline: string; detail: string }
}

export const caseStudies: CaseStudy[] = [
  {
    title: 'Contratação de funcionários',
    role: 'Grande empresa, por meio de uma consultoria',
    work: 'Contratação automatizada, do pedido de vaga até a admissão',
    result: { headline: 'Cada vaga em um painel', detail: 'que o RH acompanha do pedido à admissão' }
  },
  {
    title: 'Folha e orçamento',
    role: 'Grande empresa, por meio de uma consultoria',
    work: 'Aplicativo para folha de pagamento, previsão de custos e orçamento',
    result: { headline: 'No lugar de planilhas', detail: '' }
  },
  {
    title: 'E-mails de admissão',
    role: 'Outra organização, por meio da mesma consultoria',
    work: 'Automação dos e-mails de admissão e de integração de funcionários novos',
    result: { headline: 'Envio automático', detail: 'na maior parte dos e-mails' }
  },
  {
    title: 'Gestão da empresa',
    role: 'Como funcionário da empresa',
    work: 'Sistema de gestão da empresa, com estoque, vendas e RH no mesmo lugar',
    result: { headline: 'Equipamentos rastreáveis', detail: 'dentro do sistema' }
  }
]
