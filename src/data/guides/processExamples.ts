import { sectionIds, sectionLink } from '@/data/landing/navigation'
import type { Guide } from '@/types/guide'
import { guides } from '.'

export const processExamples: Guide = {
  summary: guides.processExamples,
  heading: 'Processos manuais que podem ser automatizados, com exemplos por área',
  intro:
    'Costuma dar para automatizar o que se repete, segue uma regra e usa informação que já está em algum arquivo ou sistema. Raramente é o processo inteiro. Por isso, cada exemplo abaixo mostra o que pode ser automático e o que continua com uma pessoa.',
  sections: [
    {
      kind: 'cards',
      id: 'como-reconhecer',
      tone: 'white',
      title: 'Quatro perguntas para reconhecer um bom candidato',
      isNumbered: true,
      cards: [
        {
          title: 'Acontece toda semana?',
          text: 'O que se repete pouco raramente compensa.'
        },
        {
          title: 'Dá para escrever a regra?',
          text: 'Se duas pessoas fazem de jeitos diferentes, combine o jeito primeiro.'
        },
        {
          title: 'A informação já está digitada em algum lugar?',
          text: 'E-mail, planilha, sistema ou arquivo servem. A memória de alguém, não.'
        },
        {
          title: 'Alguém percebe quando dá errado?',
          text: 'Se um erro pode passar sem ninguém ver, a conferência entra no processo desde o começo.'
        }
      ],
      closing:
        'Quatro respostas "sim" são um bom sinal. Com um "não", comece por resolver esse ponto.'
    },
    {
      kind: 'examples',
      id: 'financeiro',
      tone: 'ice',
      title: 'Financeiro',
      examples: [
        {
          name: 'Aviso de vencimento',
          automatic: 'separar o que vai vencer e enviar o boleto ou o lembrete.',
          team: 'falar com quem não pagou.',
          link: {
            label: 'Veja a cobrança etapa por etapa',
            to: guides.customerBilling.path
          }
        },
        {
          name: 'Conferência de pagamentos',
          automatic: 'comparar o extrato com as contas em aberto.',
          team: 'resolver o que não bateu.'
        },
        {
          name: 'Reembolso de despesas',
          automatic: 'receber o pedido, cobrar o comprovante que falta e avisar quem aprova.',
          team: 'aprovar ou recusar.'
        }
      ]
    },
    {
      kind: 'examples',
      id: 'compras-e-estoque',
      tone: 'ice',
      title: 'Compras e estoque',
      examples: [
        {
          name: 'Nota fiscal de entrada',
          automatic: 'ler o arquivo da nota e comparar com o pedido.',
          team: 'conferir a mercadoria e decidir as diferenças.',
          link: {
            label: 'Veja a nota de entrada etapa por etapa',
            to: guides.purchaseInvoice.path
          }
        },
        {
          name: 'Pedido de compra',
          automatic: 'levar o pedido a quem aprova e avisar quem pediu.',
          team: 'aprovar e negociar.'
        },
        {
          name: 'Estoque baixo',
          automatic: 'avisar quando um item chega ao mínimo que você definiu.',
          team: 'decidir se compra, quanto e de quem.'
        }
      ]
    },
    {
      kind: 'examples',
      id: 'comercial-e-atendimento',
      tone: 'ice',
      title: 'Comercial e atendimento',
      examples: [
        {
          name: 'Pedido que chega por mensagem',
          automatic:
            'ler o pedido e preparar o lançamento. Texto livre e áudio precisam de inteligência artificial.',
          team: 'confirmar antes de o pedido entrar.'
        },
        {
          name: 'Proposta sem resposta',
          automatic: 'lembrar o vendedor de que a proposta está parada há alguns dias.',
          team: 'escolher o que dizer ao cliente.'
        },
        {
          name: 'Agendamento',
          automatic: 'confirmar o horário e avisar quando alguém desmarca.',
          team: 'encaixes e casos especiais.'
        }
      ]
    },
    {
      kind: 'examples',
      id: 'pessoas',
      tone: 'ice',
      title: 'Pessoas e RH',
      examples: [
        {
          name: 'Documentos de admissão',
          automatic: 'pedir os documentos e lembrar o que falta.',
          team: 'revisar e aprovar.'
        },
        {
          name: 'Acessos de quem entra e de quem sai',
          automatic: 'avisar cada responsável do que precisa criar ou encerrar, com prazo.',
          team: 'definir a que cada pessoa tem acesso.'
        }
      ],
      closing:
        'Aqui há dados pessoais. Peça só o que for necessário e combine quem pode ver e por quanto tempo cada documento fica guardado, porque a lei fixa prazo para alguns. A escolha de quem contratar deve ficar com pessoas. Se um sistema decidir sozinho, quem for afetado pode pedir a revisão dessa decisão (LGPD, art. 20).'
    },
    {
      kind: 'examples',
      id: 'administrativo',
      tone: 'ice',
      title: 'Administrativo e gestão',
      examples: [
        {
          name: 'Vencimento de contratos e licenças',
          automatic: 'avisar o responsável com a antecedência que você escolher.',
          team: 'renovar, negociar ou encerrar.'
        },
        {
          name: 'Relatório da semana',
          automatic: 'juntar os números de cada sistema na mesma planilha, no mesmo dia.',
          team: 'entender o que mudou e decidir o que fazer.'
        },
        {
          name: 'Cadastro repetido',
          automatic: 'copiar o cadastro de um sistema para o outro e apontar o que está diferente.',
          team: 'dizer qual dos dois está certo.'
        }
      ]
    },
    {
      kind: 'text',
      id: 'com-ou-sem-ia',
      tone: 'white',
      title: 'Quais desses exemplos precisam de inteligência artificial?',
      paragraphs: [
        'A minoria. Quando a informação já vem organizada, como data, valor e código, uma regra simples resolve e é mais fácil de conferir.',
        'A inteligência artificial ajuda quando a informação chega solta: mensagem escrita de qualquer jeito, áudio, foto ou documento sem padrão. Nesses casos ela pode errar, e uma pessoa confere antes do passo que não dá para desfazer.'
      ]
    },
    {
      kind: 'list',
      id: 'quando-nao-vale',
      tone: 'white',
      title: 'O que não vale automatizar',
      items: [
        'Tarefa rara, mesmo que seja chata.',
        'Processo que muda toda semana.',
        'Decisão que depende de conversa, como negociar, demitir ou pedir desculpas a um cliente.',
        'Etapa que ninguém usa. Essa é melhor cortar.',
        'O que o seu sistema já faz e ninguém ligou.'
      ],
      closing: 'Se for o seu caso, nós dizemos, mesmo que a conversa termine sem projeto.'
    },
    {
      kind: 'text',
      id: 'por-qual-comecar',
      tone: 'white',
      title: 'Por qual começar',
      paragraphs: [
        'Entre os candidatos que passaram nas quatro perguntas, escolha o que toma mais horas por mês e tem menos exceções. O mais complicado pode esperar: o primeiro serve também para a equipe aprender a confiar no processo.',
        'Antes de mudar, anote quanto tempo ele toma hoje e quantas vezes dá errado. Sem isso, depois não dá para saber se melhorou.'
      ],
      links: [
        {
          label: 'Calcule as horas que a tarefa toma',
          to: sectionLink(sectionIds.calculator)
        },
        {
          label: 'O processo vive em uma planilha? Veja por onde começar',
          to: guides.replaceSpreadsheet.path
        }
      ]
    },
    {
      kind: 'cards',
      id: 'como-a-lecabe-faz',
      tone: 'night',
      title: 'Como a Lecabe faz',
      lead: 'A Lecabe automatiza processos administrativos de pequenas e médias empresas, sob medida, com ou sem inteligência artificial.',
      cards: [
        {
          title: 'Um processo por vez',
          text: 'Você decide o próximo depois de ver o primeiro funcionando.'
        },
        {
          title: 'Verificamos antes de propor',
          text: 'Primeiro vemos se os seus sistemas permitem a ligação. Se não der, avisamos.'
        },
        {
          title: 'O que desenvolvemos para você é da sua empresa',
          text: 'Passa a ser seu depois da quitação. Peças que a Lecabe já tinha, código aberto e serviços de terceiros seguem as próprias licenças.'
        }
      ],
      closing:
        'Os exemplos desta página são ilustrativos e não descrevem o projeto de nenhum cliente.'
    }
  ],
  faq: {
    title: 'Dúvidas sobre o que automatizar',
    questions: [
      {
        question: 'O meu processo não está na lista. Dá para automatizar?',
        answer:
          'Talvez. Passe-o pelas quatro perguntas do começo da página. A área importa menos do que a regra e a repetição.'
      },
      {
        question: 'Preciso trocar os sistemas que uso?',
        answer:
          'Em geral, não. O mais comum é ligar o que já existe. Antes de propor, conferimos se cada sistema permite isso.'
      },
      {
        question: 'Dá para automatizar só uma parte?',
        answer:
          'Dá, e costuma ser o melhor começo. Escolha a etapa que mais se repete e deixe o resto como está.'
      },
      {
        question: 'A automação substitui alguém da equipe?',
        answer:
          'Ela tira tarefas, e cada empresa decide o que fazer com esse tempo. Exceções, conferências e decisões importantes devem continuar com pessoas.'
      }
    ]
  },
  invitation: {
    title: 'Qual processo mais se repete na sua empresa?',
    prompt: 'Conte em uma mensagem o que é feito, por quem e quantas vezes por semana.'
  },
  contact: {
    whatsappMessage:
      'Olá! Li a página com exemplos de processos e quero falar de um da minha empresa.',
    mailSubject: 'Um processo da minha empresa'
  }
}
