export interface CaseStudy {
  client: string
  role: string
  work: string
  result: { headline: string; detail: string; isText: boolean }
}

export const caseStudies: CaseStudy[] = [
  {
    client: 'AB InBev',
    role: 'Zé Delivery, pela NTT Data',
    work: 'Contratação automatizada, do pedido de vaga até a admissão',
    result: {
      headline: 'Cada vaga em um painel',
      detail: 'que o RH acompanha do pedido à admissão',
      isText: true
    }
  },
  {
    client: 'AB InBev',
    role: 'ZBB, pela NTT Data',
    work: 'Aplicativo para folha de pagamento, previsão de custos e orçamento',
    result: { headline: 'No lugar de planilhas', detail: '', isText: true }
  },
  {
    client: 'Instituto Sonho Grande',
    role: 'Desde nov de 2026, pela NTT Data',
    work: 'Automação dos e-mails de admissão e de integração de funcionários novos',
    result: {
      headline: '70% ou mais',
      detail: 'dos e-mails saem de forma automática',
      isText: false
    }
  },
  {
    client: 'GAG Reciclagem de Eletrônicos',
    role: 'Como funcionário da empresa, até 2024',
    work: 'Sistema de gestão da empresa, com estoque, vendas e RH no mesmo lugar',
    result: { headline: '100%', detail: 'dos equipamentos rastreáveis no sistema', isText: false }
  }
]
