import { guides } from '@/data/guides'
import type { PageLink } from '@/types/content'
import type { GlyphName } from './glyphs'

/** Who carries out a step: a fixed rule, AI, AI only if it pays off, or a person. */
export type StepActor = 'rule' | 'ai' | 'optional-ai' | 'person'

export type Period = 'month' | 'week'

export interface ProcessStep {
  actor: StepActor
  icon: GlyphName
  text: string
  /** What the person is doing while the path waits; "decidindo" when missing. */
  activity?: string
}

export interface ProcessExample {
  id: string
  label: string
  icon: GlyphName
  /** How the process is named inside a sentence, e.g. in the WhatsApp message. */
  taskName: string
  /** Illustrative workload used to pre-fill the hours calculator. */
  workload: { occurrences: number; period: Period; minutes: number }
  today: string
  verdict: { headline: string; reason: string }
  steps: ProcessStep[]
  /** Page that goes deeper into the process. */
  link?: PageLink
}

export const actorLabels: Record<StepActor, string> = {
  rule: 'Automático',
  ai: 'IA',
  'optional-ai': 'IA, opcional',
  person: 'Pessoa'
}

export const processExamples: ProcessExample[] = [
  {
    id: 'cobranca',
    label: 'Cobrança de clientes',
    icon: 'barcode',
    taskName: 'cobrança de clientes',
    workload: { occurrences: 200, period: 'month', minutes: 6 },
    today: 'alguém olha a planilha, confere quem pagou e cobra um por um.',
    verdict: {
      headline: 'Não precisa de IA.',
      reason: 'Datas e valores já estão organizados, então uma regra simples resolve.'
    },
    steps: [
      { actor: 'rule', icon: 'spreadsheet', text: 'Lê a planilha ou o sistema e separa o que vence' },
      { actor: 'rule', icon: 'receipt', text: 'Confere quais pagamentos já entraram e dá baixa' },
      { actor: 'rule', icon: 'invoice', text: 'Envia o boleto e o lembrete a quem ainda não pagou' },
      { actor: 'person', icon: 'conversation', text: 'Decide como falar com quem passou do prazo' },
      { actor: 'rule', icon: 'notify', text: 'Atualiza a planilha e avisa o financeiro' }
    ],
    link: { label: 'Cobrança passo a passo', to: guides.customerBilling.path }
  },
  {
    id: 'nota',
    label: 'Nota fiscal de compra',
    icon: 'document',
    taskName: 'conferência de nota fiscal',
    workload: { occurrences: 60, period: 'week', minutes: 6 },
    today: 'alguém abre cada nota e confere com o pedido, linha por linha.',
    verdict: {
      headline: 'Não precisa de IA.',
      reason: 'A nota eletrônica já chega organizada, então o computador compara item por item sem ajuda.'
    },
    steps: [
      { actor: 'rule', icon: 'inbox', text: 'Recebe o arquivo da nota que chega por e-mail' },
      {
        actor: 'rule',
        icon: 'compare',
        text: 'Compara itens, quantidades e preços com o pedido de compra'
      },
      { actor: 'rule', icon: 'sort', text: 'Separa as notas que batem das que têm diferença' },
      { actor: 'person', icon: 'decide', text: 'Decide o que fazer com cada diferença' },
      { actor: 'rule', icon: 'system', text: 'Lança a nota no sistema e avisa o financeiro' }
    ],
    link: { label: 'Nota de entrada passo a passo', to: guides.purchaseInvoice.path }
  },
  {
    id: 'pedido',
    label: 'Pedido por WhatsApp',
    icon: 'chat',
    taskName: 'lançamento de pedido do WhatsApp',
    workload: { occurrences: 80, period: 'week', minutes: 5 },
    today: 'alguém lê a conversa e digita o pedido de novo no sistema.',
    verdict: {
      headline: 'Precisa de IA em uma etapa.',
      reason: 'Cada cliente escreve de um jeito, e só a IA entende texto livre e áudio.'
    },
    steps: [
      { actor: 'rule', icon: 'voiceMessage', text: 'Recebe a mensagem, o áudio ou o PDF do cliente' },
      { actor: 'ai', icon: 'scanText', text: 'Lê o pedido e identifica produtos e quantidades' },
      { actor: 'rule', icon: 'checklist', text: 'Confere cadastro, preço e estoque' },
      { actor: 'person', icon: 'confirm', text: 'Confirma o pedido antes de ele entrar' },
      { actor: 'rule', icon: 'reply', text: 'Lança no sistema e responde ao cliente' }
    ]
  },
  {
    id: 'admissao',
    label: 'Admissão de funcionário',
    icon: 'idCard',
    taskName: 'admissão de funcionário',
    workload: { occurrences: 4, period: 'month', minutes: 120 },
    today: 'o RH cobra documentos por mensagem e repete os mesmos e-mails.',
    verdict: {
      headline: 'A IA é opcional.',
      reason: 'Com poucas admissões por mês, uma pessoa confere os documentos sem perder tempo.'
    },
    steps: [
      {
        actor: 'rule',
        icon: 'requestDocument',
        text: 'Pede os documentos assim que a contratação é aprovada'
      },
      {
        actor: 'optional-ai',
        icon: 'badge',
        text: 'Confere se cada documento é o certo e está legível'
      },
      { actor: 'person', icon: 'sign', text: 'Revisa e aprova a admissão' },
      { actor: 'rule', icon: 'send', text: 'Envia os e-mails de boas-vindas e de acesso' },
      { actor: 'rule', icon: 'register', text: 'Cadastra a pessoa nos sistemas da empresa' }
    ]
  }
]
