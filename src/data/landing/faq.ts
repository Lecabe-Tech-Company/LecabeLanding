import { guides } from '@/data/guides'
import type { PageLink } from '@/types/content'

export interface Question {
  question: string
  answer: string
  /** Shorter wording for phones, where every section has to fit on one screen. */
  short?: { question: string; answer?: string }
  /** Page that goes deeper into the answer. */
  link?: PageLink
}

export const landingFaq: Question[] = [
  {
    question: 'Preciso usar inteligência artificial?',
    answer:
      'Não. Muitos processos administrativos seguem regras claras e funcionam melhor sem IA. Indicamos IA quando a informação chega em texto livre, áudio, foto ou documento sem padrão.',
    short: { question: 'Preciso usar IA?' }
  },
  {
    question: 'Funciona com o ERP ou outro sistema que eu já uso?',
    answer:
      'Depende de como ele troca informações com outros programas. Alguns se conectam direto, outros exportam arquivo ou planilha. O mesmo vale para portais e sistemas de franquia ou de parceiros. Diga o nome dele na conversa: conferimos antes de propor qualquer coisa e, se não der, avisamos.',
    short: {
      question: 'Funciona com o meu ERP?',
      answer:
        'Depende de como ele troca informações com outros programas: alguns se conectam direto, outros exportam arquivo ou planilha. Vale também para portais e sistemas de franquia. Diga o nome dele: conferimos antes de propor e, se não der, avisamos.'
    }
  },
  {
    question: 'Só uso planilha, formulário e e-mail. Serve?',
    answer:
      'Serve. A automação pode ler e preencher a sua planilha, receber o formulário e enviar o e-mail. Você não precisa comprar um sistema para começar.',
    short: { question: 'Só uso planilha. Serve?' },
    link: { label: 'Veja como substituir a planilha sem parar a rotina', to: guides.replaceSpreadsheet.path }
  },
  {
    question: 'Como vocês definem o valor e o prazo?',
    answer:
      'Os dois dependem das etapas e dos sistemas do seu processo. Por isso, só saem depois que entendemos como o trabalho é feito, e nada é construído antes de você aprovar.',
    short: { question: 'Como definem valor e prazo?' }
  },
  {
    question: 'E se não valer a pena automatizar?',
    answer:
      'Nós dizemos. Às vezes uma ferramenta pronta resolve, ou basta mudar o processo ou ajustar o sistema que você já paga. O trabalho sob medida faz sentido quando nada pronto cobre o caminho inteiro.',
    short: { question: 'E se não valer a pena?' }
  },
  {
    question: 'Quem cuida da automação depois da entrega?',
    answer:
      'Depois da quitação, tudo o que desenvolvemos para você é da sua empresa, com a documentação. Quem cuida pode ser a Lecabe ou outra equipe. Combinamos isso antes de construir.',
    short: { question: 'Quem cuida depois da entrega?' }
  },
  {
    question: 'Como vocês tratam os dados da minha empresa?',
    answer:
      'A primeira conversa não exige nenhum dado. Se o projeto seguir, combinamos antes de começar quais dados serão usados, onde ficam e quem pode acessar.',
    short: { question: 'E os dados da minha empresa?' }
  }
]
