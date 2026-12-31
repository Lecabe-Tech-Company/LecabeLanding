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
  }
} as const satisfies Record<string, PageSummary>
