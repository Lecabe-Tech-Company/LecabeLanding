import type { PageSummary } from '@/types/content'

/** Kept apart from the texts, so linking to a guide does not load the whole page. */
export const guides = {
  replaceSpreadsheet: {
    path: '/automacao/substituir-planilha',
    name: 'Substituir planilha',
    title: 'Substituir planilha por sistema sem parar a rotina',
    description:
      'Veja quando a planilha deixou de dar conta, quando basta automatizar em volta dela e como fazer a troca uma etapa por vez.'
  }
} as const satisfies Record<string, PageSummary>
