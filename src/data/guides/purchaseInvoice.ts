import { sectionIds, sectionLink } from '@/data/landing/navigation'
import type { Guide } from '@/types/guide'
import { guides } from '.'

export const purchaseInvoice: Guide = {
  summary: guides.purchaseInvoice,
  heading: 'Como lançar a nota fiscal de entrada sem digitar item por item',
  intro:
    'A nota eletrônica já vem em um arquivo organizado, com itens, quantidades e valores. Dá para ler esse arquivo, comparar com o pedido de compra e lançar no sistema. A equipe olha só o que não bateu.',
  sections: [
    {
      kind: 'text',
      id: 'por-onde-comecar',
      tone: 'white',
      title: 'Comece pelo pedido, não pela nota',
      paragraphs: [
        'Ler a nota é a parte fácil. O difícil é saber se ela está certa, e para isso é preciso ter com o que comparar.',
        'Se a compra foi combinada por telefone ou mensagem e ninguém registrou, a automação só vai lançar mais rápido o que veio errado.',
        'Por isso, o primeiro passo costuma ser simples: todo pedido registrado em um lugar só, mesmo que seja uma planilha.'
      ],
      links: [
        {
          label: 'Calcule as horas que as notas tomam',
          to: sectionLink(sectionIds.calculator)
        },
        { label: 'Veja quando a planilha basta', to: guides.replaceSpreadsheet.path }
      ]
    },
    {
      kind: 'process',
      id: 'exemplo',
      tone: 'white',
      title: 'Exemplo: da chegada da nota ao lançamento',
      item: 'document',
      steps: [
        {
          actor: 'rule',
          icon: 'inbox',
          text: 'Recebe o arquivo da nota e confere se ela é válida'
        },
        {
          actor: 'rule',
          icon: 'compare',
          text: 'Encontra o pedido e compara itens, quantidades e preços'
        },
        {
          actor: 'person',
          icon: 'decide',
          text: 'Confirma que a mercadoria chegou e resolve as diferenças',
          activity: 'conferindo'
        },
        { actor: 'rule', icon: 'system', text: 'Lança no sistema o que foi aprovado' },
        { actor: 'rule', icon: 'notify', text: 'Avisa o financeiro do valor e do vencimento' }
      ],
      closing: 'Exemplo ilustrativo. O caminho muda conforme o seu sistema e o jeito de comprar.'
    },
    {
      kind: 'cards',
      id: 'o-que-comparar',
      tone: 'ice',
      title: 'O que comparar antes de lançar',
      cards: [
        {
          title: 'Nota e pedido',
          text: 'Item, quantidade, preço, frete e prazo de pagamento.'
        },
        {
          title: 'Nota e mercadoria',
          text: 'O que está escrito e o que foi descarregado. Aqui alguém precisa olhar.'
        },
        {
          title: 'Nota e cadastro',
          text: 'O fornecedor chama o produto por um código, e você, por outro. A primeira ligação entre os dois é feita por uma pessoa e fica guardada.'
        },
        {
          title: 'Nota repetida',
          text: 'A mesma nota não pode entrar duas vezes.'
        }
      ],
      closing:
        'Combine também a diferença que você aceita. Centavos de arredondamento não precisam parar o lançamento.'
    },
    {
      kind: 'cards',
      id: 'xml-pdf-ou-papel',
      tone: 'white',
      title: 'XML, PDF ou papel?',
      cards: [
        {
          title: 'XML',
          text: 'É o arquivo da nota eletrônica. Quem vende deve enviar ou deixar disponível para quem compra. É por ele que a automação deve começar.'
        },
        {
          title: 'PDF ou papel (DANFE)',
          text: 'É um documento auxiliar, para acompanhar a mercadoria e facilitar a consulta. Serve para achar a nota, não para substituir o arquivo.'
        }
      ],
      closing:
        'Quem recebe também deve verificar se a nota é válida e guardar o arquivo pelo prazo da lei. Pergunte ao seu contador qual prazo e qual exceção valem para você.'
    },
    {
      kind: 'text',
      id: 'nota-desconhecida',
      tone: 'ice',
      title: 'Chegou uma nota que ninguém pediu?',
      paragraphs: [
        'Acontece de uma nota ser emitida para a sua empresa sem que ninguém reconheça a compra. Quem recebe pode registrar, na Secretaria da Fazenda, que não reconhece a operação.',
        'O prazo geral é de 90 dias, contados da autorização da nota. Sem registro nesse prazo, a compra é considerada confirmada para o Fisco. Em alguns casos, o registro é obrigatório e o prazo é menor: distribuidores, postos e atacadistas de combustíveis, bebidas e cigarros, e quem recebe álcool não combustível a granel. O estado pode exigir de outras empresas. Confira o seu caso com o contador.',
        'A automação pode mostrar essas notas cedo e lembrar o prazo. Quem decide é uma pessoa.'
      ]
    },
    {
      kind: 'list',
      id: 'o-que-fica-com-pessoas',
      tone: 'white',
      title: 'O que não deve ser automático',
      items: [
        'Aceitar preço ou quantidade diferente do combinado.',
        'Recusar a mercadoria ou pedir devolução.',
        'Definir a classificação fiscal e o imposto de um produto novo. A regra vem do contador, e a automação só aplica.',
        'Dizer ao Fisco que a compra não é sua.'
      ]
    },
    {
      kind: 'list',
      id: 'quando-nao-vale',
      tone: 'ice',
      title: 'Quando não vale automatizar',
      items: [
        'Chegam poucas notas por mês, quase sempre com poucos itens.',
        'O seu sistema já importa o arquivo da nota, e falta só ligar ou treinar a equipe.',
        'As compras não têm pedido, e ainda não dá para mudar isso.',
        'O contador já faz o lançamento, e você só precisa pagar no dia certo.'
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
          text: 'Muitos sistemas de gestão importam o arquivo da nota. Se o seu faz isso e compara com o pedido, comece por ele.'
        },
        {
          title: 'Sob medida',
          text: 'Faz sentido quando o pedido está em um lugar, a nota em outro e o lançamento em um terceiro, e alguém leva os dados de um para o outro.'
        }
      ],
      closing:
        'Também dá para juntar os dois: o sistema lança, e a automação busca, compara e separa as diferenças antes.'
    },
    {
      kind: 'cards',
      id: 'como-a-lecabe-faz',
      tone: 'night',
      title: 'Como a Lecabe faz',
      lead: 'A Lecabe automatiza processos administrativos de pequenas e médias empresas, sob medida, com ou sem inteligência artificial. Para ler o arquivo da nota eletrônica, não é preciso IA.',
      cards: [
        {
          title: 'Verificamos antes de propor',
          text: 'Primeiro vemos se o seu sistema permite a ligação. Se não der, avisamos.'
        },
        {
          title: 'As regras fiscais vêm do seu contador',
          text: 'Nós escrevemos o que ele definir e testamos com notas da sua empresa, com a sua autorização e só para esse teste.'
        },
        {
          title: 'O que desenvolvemos é da sua empresa',
          text: 'Passa a ser seu depois da quitação. Código aberto e serviços de terceiros seguem as próprias licenças.'
        }
      ]
    }
  ],
  faq: {
    title: 'Dúvidas sobre nota fiscal de entrada',
    questions: [
      {
        question: 'Funciona com o meu ERP?',
        answer:
          'Depende de como ele troca informações. Alguns se conectam direto, outros recebem arquivo ou planilha. Diga o nome dele na conversa, e conferimos antes de propor.'
      },
      {
        question: 'E se o fornecedor mandar só o PDF?',
        answer:
          'Peça o arquivo XML: ele deve ser enviado ou ficar disponível para quem compra. O número da chave, que está no PDF, ajuda a encontrar a nota.'
      },
      {
        question: 'Vale para nota de serviço?',
        answer:
          'O caminho é parecido, mas a nota de serviço é outro documento, com regras próprias. Avaliamos separado.'
      },
      {
        question: 'A automação evita multa ou erro de imposto?',
        answer:
          'Não prometemos isso. Ela tira a digitação e mostra as diferenças. A regra de imposto e a revisão continuam com o seu contador.'
      }
    ],
    note: 'Este texto é informativo e não substitui o seu contador. Regras conferidas em 31/12/2026.'
  },
  related: {
    label: 'Outros processos que dá para automatizar',
    to: guides.processExamples.path
  },
  invitation: {
    title: 'Como a nota chega à sua empresa hoje?',
    prompt: 'Conte em uma mensagem por onde ela chega, quem confere e onde é lançada.'
  },
  contact: {
    whatsappMessage:
      'Olá! Li a página sobre nota fiscal de entrada e quero falar de como lançamos as notas na minha empresa.',
    mailSubject: 'Notas fiscais de entrada na minha empresa'
  }
}
