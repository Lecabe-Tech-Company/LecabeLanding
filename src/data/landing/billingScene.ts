import type { GlyphName } from './glyphs'

export interface BillingRow {
  client: string
  dueDate: string
  status: string
  isException: boolean
}

export interface ManualAction {
  label: string
  /** Team minutes the action takes; 0 means waiting on someone else. */
  minutes: number
}

export interface Station {
  label: string
  icon: GlyphName
  isPerson: boolean
}

export const billingRows: BillingRow[] = [
  { client: 'Cliente A', dueDate: '5 jan', status: 'Pago', isException: false },
  { client: 'Cliente B', dueDate: '5 jan', status: 'Pago', isException: false },
  { client: 'Cliente C', dueDate: '8 jan', status: 'Novo prazo', isException: true },
  { client: 'Cliente D', dueDate: '8 jan', status: 'Pago', isException: false }
]

/** Illustrative minutes, labelled as an example on the page. */
export const manualActions: ManualAction[] = [
  { label: 'Consultar o cliente', minutes: 1 },
  { label: 'Perguntar ao financeiro', minutes: 2 },
  { label: 'Enviar o e-mail', minutes: 2 },
  { label: 'Aguardar a resposta', minutes: 0 },
  { label: 'Marcar como pago', minutes: 1 }
]

export const exceptionAction = 'Combinar novo prazo'

export const stations: Station[] = [
  { label: 'Consulta', icon: 'spreadsheet', isPerson: false },
  { label: 'Avisa', icon: 'send', isPerson: false },
  { label: 'Confere', icon: 'receipt', isPerson: false },
  { label: 'Decide', icon: 'conversation', isPerson: true }
]

export const minutesPerRow = manualActions.reduce((total, action) => total + action.minutes, 0)
export const manualMinutes = minutesPerRow * billingRows.length
/** Once automated, only the exceptions take up the team's time. */
export const automatedMinutes = minutesPerRow * billingRows.filter(row => row.isException).length

export const sceneDescription =
  'Uma planilha com quatro cobranças. À mão, cada linha pede consultar o cliente, perguntar ao financeiro, enviar o e-mail, aguardar a resposta e marcar como pago. Automatizado, as linhas passam por consultar, avisar e conferir, e só a do Cliente C para em uma pessoa, que decide.'
