import { sectionIds, sectionLink } from '@/data/landing/navigation'
import type { Guide } from '@/types/guide'
import { guides } from '.'

export const replaceSpreadsheet: Guide = {
  summary: guides.replaceSpreadsheet,
  heading: 'Como substituir planilhas por um sistema sem parar a rotina',
  intro:
    'Comece pela planilha que mais gente preenche e que mais trava o trabalho dos outros. Antes de trocar, veja se basta automatizar o que acontece em volta dela. Muitas vezes a planilha fica, e o que sai é o trabalho de copiar, conferir e avisar.',
  sections: [
    {
      kind: 'list',
      id: 'sinais',
      tone: 'white',
      title: 'Sinais de que a planilha não dá mais conta',
      items: [
        'A mesma informação é digitada em dois lugares.',
        'Existem versões diferentes, e ninguém sabe qual vale.',
        'Só uma pessoa entende as fórmulas.',
        'Alguém precisa lembrar os outros de preencher.',
        'O erro só aparece quando o cliente ou o fornecedor reclama.'
      ],
      closing:
        'Se você marcou um, talvez baste arrumar a planilha. Com três ou mais, vale olhar o processo inteiro.'
    },
    {
      kind: 'cards',
      id: 'caminhos',
      tone: 'white',
      title: 'Três caminhos, do mais simples ao mais completo',
      cards: [
        {
          title: 'Arrumar a planilha',
          text: 'Serve quando poucas pessoas usam e o problema é organização: campos fixos, listas de opções e uma versão só.'
        },
        {
          title: 'Automatizar em volta dela',
          text: 'Serve quando a planilha funciona, mas alguém passa o dia copiando dados, enviando avisos e conferindo.'
        },
        {
          title: 'Trocar por um sistema',
          text: 'Serve quando muita gente mexe ao mesmo tempo, cada um deve ver só a sua parte ou é preciso saber quem mudou o quê.'
        }
      ]
    },
    {
      kind: 'cards',
      id: 'por-onde-comecar',
      tone: 'ice',
      title: 'Qual planilha resolver primeiro',
      lead: 'Responda três perguntas sobre cada uma:',
      isNumbered: true,
      cards: [
        {
          title: 'Quantas pessoas esperam por ela?',
          text: 'Quanto mais gente parada, maior o ganho.'
        },
        {
          title: 'Quantas vezes por semana ela é preenchida?',
          text: 'O que se repete todo dia compensa antes.'
        },
        {
          title: 'O que acontece quando ela está errada?',
          text: 'Dê preferência à que custa dinheiro ou cliente.'
        }
      ],
      closing: 'A que ganhar em duas das três é a primeira.',
      link: {
        label: 'Calcule as horas que essa tarefa toma',
        to: sectionLink(sectionIds.calculator)
      }
    },
    {
      kind: 'process',
      id: 'exemplo',
      tone: 'white',
      title: 'Exemplo: pedidos de compra em uma planilha',
      item: 'document',
      steps: [
        {
          actor: 'person',
          icon: 'checklist',
          text: 'Pede a compra em um formulário curto',
          activity: 'pedindo'
        },
        {
          actor: 'rule',
          icon: 'spreadsheet',
          text: 'Coloca o pedido na lista, com data e responsável'
        },
        { actor: 'rule', icon: 'send', text: 'Avisa quem aprova' },
        { actor: 'person', icon: 'decide', text: 'Aprova, recusa ou pede ajuste' },
        { actor: 'rule', icon: 'notify', text: 'Atualiza a lista e avisa quem pediu' }
      ],
      closing:
        'Exemplo ilustrativo. Aqui a lista pode continuar sendo a sua planilha, porque o que mudou foi o caminho até ela.'
    },
    {
      kind: 'stages',
      id: 'como-trocar',
      tone: 'white',
      title: 'Como fazer a troca, uma etapa por vez',
      stages: [
        {
          title: 'Desenhe o caminho de hoje',
          text: 'Quem preenche, quem confere e quem usa o resultado.'
        },
        {
          title: 'Corte o que ninguém usa',
          text: 'Coluna que não serve para decidir nada não precisa ir junto.'
        },
        {
          title: 'Limpe os dados',
          text: 'Nomes repetidos e datas em formatos diferentes atrapalham qualquer sistema.'
        },
        {
          title: 'Teste com casos de verdade',
          text: 'Deixe o novo e a planilha lado a lado e compare.'
        },
        {
          title: 'Encerre a planilha',
          text: 'Guarde a antiga só para consulta, para ninguém voltar a preenchê-la.'
        }
      ]
    },
    {
      kind: 'list',
      id: 'quando-nao-vale',
      tone: 'ice',
      title: 'Quando não vale automatizar',
      items: [
        'A tarefa acontece poucas vezes por mês e toma pouco tempo.',
        'As regras mudam toda semana. Primeiro combine como o trabalho deve ser feito.',
        'Cada caso é decidido na conversa, sem um padrão que se repita.',
        'O sistema que você já paga faz isso, e falta só configurar.'
      ],
      closing: 'Se for o seu caso, nós dizemos, mesmo que a conversa termine sem projeto.'
    },
    {
      kind: 'cards',
      id: 'pronto-ou-sob-medida',
      tone: 'white',
      title: 'Sistema pronto ou sob medida?',
      cards: [
        {
          title: 'Pronto',
          text: 'É a melhor escolha quando o seu jeito de trabalhar é parecido com o de outras empresas. Financeiro básico e emissão de nota costumam ter boas opções.'
        },
        {
          title: 'Sob medida',
          text: 'Faz sentido quando nada pronto cobre o caminho inteiro, ou quando os programas que você usa não conversam entre si.'
        }
      ],
      closing:
        'Também dá para juntar os dois: manter o sistema pronto e automatizar só a parte que ainda depende da planilha.'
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
          title: 'A sua equipe continua decidindo',
          text: 'A automação faz o repetitivo e chama uma pessoa quando algo foge da regra.'
        },
        {
          title: 'O código é da sua empresa',
          text: 'Depois da quitação, ele é seu. Se trocar de fornecedor, outra equipe continua.'
        }
      ]
    },
    {
      kind: 'text',
      id: 'projeto',
      tone: 'ice',
      title: 'Um aplicativo no lugar de planilhas',
      lead: 'Patrick Grilanda, fundador da Lecabe, trabalhou pela NTT Data em um aplicativo para a AB InBev. O aplicativo reúne folha de pagamento, previsão de custos e orçamento, no lugar de planilhas.',
      link: { label: 'Ver os projetos do fundador', to: '/projetos' }
    }
  ],
  faq: {
    title: 'Dúvidas sobre trocar a planilha',
    questions: [
      {
        question: 'Preciso abandonar o Excel?',
        answer:
          'Não. Ele continua bom para análises, simulações e contas de uma pessoa só. O que costuma sair dele é o processo que várias pessoas preenchem.'
      },
      {
        question: 'Dá para aproveitar os dados que já tenho?',
        answer:
          'Em geral, sim, depois de uma limpeza. Vale separar o que ainda é usado do que só ocupa espaço, e levar apenas a primeira parte.'
      },
      {
        question: 'Posso trocar só uma parte da planilha?',
        answer:
          'Pode, e costuma ser mais seguro. Comece pela etapa que mais se repete e deixe o resto como está até ela funcionar bem.'
      },
      {
        question: 'E se a equipe continuar usando a planilha antiga?',
        answer:
          'Quase sempre isso mostra que o caminho novo ficou mais longo que o velho. Pergunte o que falta, ajuste e só então encerre a planilha.'
      }
    ]
  },
  invitation: {
    title: 'Qual planilha mais dá trabalho na sua empresa?',
    prompt: 'Conte em uma mensagem quem preenche, quem usa e onde trava.'
  },
  contact: {
    whatsappMessage:
      'Olá! Li a página sobre substituir planilha e quero falar de uma planilha da minha empresa.',
    mailSubject: 'Planilha da minha empresa'
  }
}
