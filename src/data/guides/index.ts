import type { PageSummary } from '@/types/content'

/** Kept apart from the texts, so linking to a guide does not load the whole page. */
export const guides = {
  replaceSpreadsheet: {
    path: '/automacao/substituir-planilha',
    name: 'Substituir planilha',
    title: 'Substituir planilha por sistema sem parar a rotina',
    description:
      'Veja quando a planilha deixou de dar conta, quando basta automatizar em volta dela e como fazer a troca uma etapa por vez.'
  },
  customerBilling: {
    path: '/automacao/cobranca-de-clientes',
    name: 'Cobrança de clientes',
    title: 'Como automatizar a cobrança de clientes',
    description:
      'Veja quais etapas da cobrança podem ser automáticas, do aviso de vencimento à conferência do pagamento, e o que continua com a sua equipe.'
  },
  purchaseInvoice: {
    path: '/automacao/nota-fiscal-de-entrada',
    name: 'Nota fiscal de entrada',
    title: 'Lançamento automático de nota fiscal de entrada',
    description:
      'Como receber a nota de compra, comparar com o pedido e lançar no sistema sem digitar, deixando só as diferenças para a equipe decidir.'
  },
  processExamples: {
    path: '/automacao/exemplos',
    name: 'Exemplos de processos',
    title: 'Processos manuais que podem ser automatizados',
    description:
      'Exemplos por área, com o que dá para automatizar, o que continua com pessoas e quando não vale a pena. Para pequenas e médias empresas.'
  }
} as const satisfies Record<string, PageSummary>
