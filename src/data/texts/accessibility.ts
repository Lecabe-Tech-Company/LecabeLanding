import { contact, mailLink, whatsappLinks } from '@/data/landing/contact'
import type { TextPage } from '@/types/textPage'

const SUBJECT = 'Acessibilidade'

const mail = `[${contact.email}](${mailLink(SUBJECT)})`
const whatsapp = `[WhatsApp](${whatsappLinks.accessibility})`

/** Describe only what was really tested, and never declare conformity with a standard without an evaluation. */
export const accessibility: TextPage = {
  heading: 'Acessibilidade',
  intro:
    'Queremos que qualquer pessoa consiga usar este site, inclusive com teclado, leitor de tela ou letras maiores.',
  sections: [
    {
      id: 'ajuda',
      title: 'Encontrou uma barreira?',
      blocks: [
        {
          text: `Escreva para ${mail} com o assunto "${SUBJECT}" e diga qual página e o que aconteceu.`
        },
        { text: `Se precisar da informação de outro jeito, enviamos por e-mail ou ${whatsapp}.` }
      ]
    },
    {
      id: 'testes',
      title: 'O que já testamos',
      blocks: [
        { text: 'Em 31 de dezembro de 2026, passamos por todas as páginas deste site:' },
        [
          {
            lead: 'Teclado:',
            text: 'percorremos cada página com a tecla Tab e conferimos se dá para ver onde você está.'
          },
          {
            lead: 'Verificação automática:',
            text: 'um programa procurou falhas de contraste, de nomes de botões e de estrutura. Corrigimos os contrastes fracos que ele apontou.'
          },
          {
            lead: 'Telas pequenas e zoom:',
            text: 'em uma tela de 320 pixels de largura, o texto se ajusta sem rolar para os lados.'
          }
        ]
      ]
    },
    {
      id: 'pendente',
      title: 'O que ainda falta testar',
      blocks: [
        {
          text: 'Ainda não testamos com leitor de tela nem com pessoas que usam recursos de acessibilidade. Por isso, não declaramos que o site cumpre uma norma. Se algo não funcionar para você, nos avise.'
        }
      ]
    }
  ]
}
