import type { PageSummary } from '@/types/content'

/** Kept apart from the texts, so linking to a page does not load all of it. */
export const textPages = {
  accessibility: {
    path: '/acessibilidade',
    name: 'Acessibilidade',
    title: 'Acessibilidade do site',
    description:
      'Como pedir ajuda se você encontrar uma barreira no site da Lecabe e o que já testamos nele com teclado e verificação automática.'
  }
} as const satisfies Record<string, PageSummary>
