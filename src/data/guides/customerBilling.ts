import { sectionIds, sectionLink } from '@/data/landing/navigation'
import type { Guide } from '@/types/guide'
import { guides } from '.'

export const customerBilling: Guide = {
  summary: guides.customerBilling,
  heading: 'Como automatizar a cobrança de clientes sem trocar o seu controle',
  intro:
    'Avisar antes do vencimento, conferir o que entrou e atualizar o controle são tarefas que se repetem e podem ser automáticas. A conversa com quem não pagou continua com uma pessoa. Em muitos casos, a planilha ou o sistema que você já usa fica onde está.',
  sections: [
    {
      kind: 'cards',
      id: 'por-onde-comecar',
      tone: 'white',
      title: 'Comece pela conferência, não pelo aviso',
      lead: 'O primeiro impulso é automatizar as mensagens. Só que uma mensagem automática com o controle desatualizado cobra quem já pagou. Por isso, a ordem mais segura é:',
      isNumbered: true,
      cards: [
        { title: 'Conferir', text: 'O que entrou, para dar baixa.' },
        { title: 'Avisar', text: 'Quem vai vencer.' },
        { title: 'Separar', text: 'Quem não pagou, para uma pessoa cuidar.' }
      ],
      links: [
        {
          label: 'Calcule as horas que a cobrança toma',
          to: sectionLink(sectionIds.calculator)
        }
      ]
    },
    {
      kind: 'process',
      id: 'exemplo',
      tone: 'white',
      title: 'Exemplo: do vencimento à baixa',
      item: 'barcode',
      steps: [
        {
          actor: 'rule',
          icon: 'receipt',
          text: 'Compara os pagamentos recebidos com as contas em aberto e dá baixa nos que batem'
        },
        {
          actor: 'person',
          icon: 'compare',
          text: 'Resolve o que não bateu, como valor diferente ou pagamento sem nome',
          activity: 'resolvendo'
        },
        { actor: 'rule', icon: 'invoice', text: 'Avisa quem tem conta perto de vencer' },
        { actor: 'rule', icon: 'sort', text: 'Monta a lista de quem passou do prazo' },
        { actor: 'person', icon: 'conversation', text: 'Decide como falar com cada um da lista' }
      ],
      closing:
        'Exemplo ilustrativo. O caminho muda conforme o seu banco, o seu sistema e a forma de pagamento.',
      links: [
        {
          label: 'Veja também a nota fiscal de entrada',
          to: guides.purchaseInvoice.path
        }
      ]
    },
    {
      kind: 'cards',
      id: 'o-que-organizar',
      tone: 'ice',
      title: 'O que organizar antes de automatizar',
      cards: [
        {
          title: 'Uma lista só',
          text: 'Cliente, valor, vencimento e situação no mesmo lugar.'
        },
        {
          title: 'Contato atualizado',
          text: 'De quem recebe a cobrança, que nem sempre é quem compra.'
        },
        {
          title: 'Um código em cada pagamento',
          text: 'Número do boleto, do Pix ou outro que ligue o valor à conta.'
        },
        {
          title: 'As exceções por escrito',
          text: 'Quem paga em data combinada, recebe tudo junto ou não deve receber aviso.'
        }
      ],
      closing: 'Se a lista ainda está espalhada, comece por ela.',
      links: [
        {
          label: 'Veja como organizar a troca da planilha',
          to: guides.replaceSpreadsheet.path
        }
      ]
    },
    {
      kind: 'cards',
      id: 'email-ou-whatsapp',
      tone: 'white',
      title: 'E-mail ou WhatsApp?',
      cards: [
        {
          title: 'E-mail',
          text: 'Leva o boleto e a nota, e deixa registro do que foi enviado. É um bom começo.'
        },
        {
          title: 'WhatsApp',
          text: 'Só para quem autorizou receber esse tipo de mensagem, e o envio para quando a pessoa pedir para sair. Serve para lembrar o vencimento ao seu próprio cliente. O WhatsApp não permite cobrança de dívidas e não explica onde fica o limite. Por isso, conferimos o seu caso antes de propor esse canal, e conta em atraso fica com uma pessoa.'
        }
      ],
      closing:
        'Nos dois, a mensagem diz quem está cobrando, o que é a conta e com quem falar se houver erro. O documento de cobrança a consumidor também traz nome, endereço e CPF ou CNPJ de quem vendeu.'
    },
    {
      kind: 'list',
      id: 'o-que-fica-com-pessoas',
      tone: 'ice',
      title: 'O que não deve ser automático',
      items: [
        'O cliente diz que já pagou ou não reconhece a conta.',
        'O cliente pede outro prazo ou desconto.',
        'O atraso é longo, ou o cliente é antigo e nunca atrasou.',
        'A mensagem anterior teve resposta, e alguém precisa ler.'
      ],
      closing:
        'Nesses casos, o aviso automático para, e uma pessoa assume. Quando quem deve é consumidor, a lei proíbe ameaça, constrangimento e exposição ao ridículo na cobrança, também em mensagem automática.'
    },
    {
      kind: 'list',
      id: 'quando-nao-vale',
      tone: 'white',
      title: 'Quando não vale automatizar',
      items: [
        'Você tem poucos clientes e fala com todos eles toda semana.',
        'Quase todos pagam no cartão ou no débito automático.',
        'O seu sistema já avisa e dá baixa, e falta só ligar essa função.',
        'Cada venda tem um acordo diferente, combinado na conversa.'
      ],
      closing: 'Se for o seu caso, nós dizemos, mesmo que a conversa termine sem projeto.'
    },
    {
      kind: 'cards',
      id: 'pronto-ou-sob-medida',
      tone: 'white',
      title: 'Sistema de cobrança pronto ou sob medida?',
      cards: [
        {
          title: 'Pronto',
          text: 'É a melhor escolha quando você quer emitir boleto ou Pix e avisar o cliente, sem etapas próprias. Bancos e sistemas financeiros costumam ter isso.'
        },
        {
          title: 'Sob medida',
          text: 'Faz sentido quando a informação está em lugares que não conversam entre si, como uma planilha de contratos, o extrato e o sistema de notas.'
        }
      ],
      closing:
        'Também dá para juntar os dois: o sistema pronto emite, e a automação cuida do que hoje alguém copia de um lugar para o outro.'
    },
    {
      kind: 'cards',
      id: 'como-a-lecabe-faz',
      tone: 'night',
      title: 'Como a Lecabe faz',
      lead: 'A Lecabe automatiza processos administrativos de pequenas e médias empresas, sob medida, com ou sem inteligência artificial. Para cobrança com data e valor organizados, uma regra simples costuma bastar.',
      cards: [
        {
          title: 'Verificamos antes de propor',
          text: 'Primeiro vemos se o seu sistema permite a ligação. Se não der, avisamos.'
        },
        {
          title: 'Os seus dados têm regra',
          text: 'Combinamos antes quais usamos, onde ficam e quem acessa.'
        },
        {
          title: 'O que desenvolvemos é da sua empresa',
          text: 'Passa a ser seu depois da quitação. Código aberto e serviços de terceiros seguem as próprias licenças.'
        }
      ]
    }
  ],
  faq: {
    title: 'Dúvidas sobre automatizar a cobrança',
    questions: [
      {
        question: 'Funciona se o meu controle é uma planilha?',
        answer:
          'Funciona, desde que cada conta tenha uma linha com cliente, valor, vencimento e situação. A automação pode ler e atualizar essa planilha.'
      },
      {
        question: 'E se o cliente receber a cobrança depois de pagar?',
        answer:
          'Pode acontecer quando o pagamento leva um tempo para aparecer. A conferência vem antes de cada aviso, para isso ser raro, e a mensagem diz com quem falar se a conta já foi paga.'
      },
      {
        question: 'O meu cliente vai perceber que a mensagem é automática?',
        answer:
          'Não há por que esconder. Um aviso de vencimento é uma informação. O importante é que uma pessoa responda quando ele escrever de volta.'
      },
      {
        question: 'Automatizar faz o cliente pagar mais rápido?',
        answer:
          'Não prometemos isso. O que muda é o trabalho da sua equipe. O efeito nos pagamentos depende dos seus clientes, e só dá para saber medindo antes e depois.'
      }
    ]
  },
  related: {
    label: 'Outros processos que dá para automatizar',
    to: guides.processExamples.path
  },
  invitation: {
    title: 'Como a sua empresa cobra hoje?',
    prompt: 'Conte em uma mensagem onde fica a lista, quem confere e quem fala com o cliente.'
  },
  contact: {
    whatsappMessage:
      'Olá! Li a página sobre cobrança de clientes e quero falar de como fazemos isso na minha empresa.',
    mailSubject: 'Cobrança de clientes na minha empresa'
  }
}
