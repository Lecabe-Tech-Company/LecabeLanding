import type { Period } from '@/data/landing/processes'

export interface Workload {
  occurrences: number
  minutes: number
  period: Period
}

export const WORKDAYS_PER_MONTH = 22
export const HOURS_PER_WORKDAY = 8
export const HOURS_PER_MONTH = WORKDAYS_PER_MONTH * HOURS_PER_WORKDAY

const WEEKS_PER_MONTH = 4.33

const formatNumber = (value: number, maximumFractionDigits = 1): string =>
  value.toLocaleString('pt-BR', { maximumFractionDigits })

const pluralize = (count: number, singular: string, plural: string): string =>
  count === 1 ? singular : plural

export const calculateMonthlyHours = ({ occurrences, minutes, period }: Workload): number =>
  (occurrences * minutes * (period === 'month' ? 1 : WEEKS_PER_MONTH)) / 60

/** Small totals keep one decimal place; from ten hours on, whole hours are enough. */
export const roundHours = (hours: number): number =>
  hours < 10 ? Math.round(hours * 10) / 10 : Math.round(hours)

export const formatHours = (hours: number): string => formatNumber(hours, hours < 10 ? 1 : 0)

export const formatRoundedHours = (hours: number): string => formatNumber(hours)

export const describeWorkdays = (hours: number): string => {
  if (hours <= 0) return 'O quadro inteiro é um mês de uma pessoa, com 22 dias de 8 horas.'
  if (hours > HOURS_PER_MONTH) {
    return 'Passa de um mês inteiro de uma pessoa, com 22 dias de 8 horas.'
  }
  const days = hours / HOURS_PER_WORKDAY
  const amount =
    days < 1 ? 'Menos de um dia' : `${formatNumber(days)} ${days < 2 ? 'dia' : 'dias'}`
  return `${amount} de trabalho de 8 horas. O quadro inteiro é um mês de uma pessoa, com 22 dias.`
}

export const assessHours = (hours: number): string => {
  if (hours <= 0) return 'Preencha os dois campos para ver a conta.'
  if (hours < 10) {
    return 'Só pelo tempo, talvez não valha automatizar. Pode valer se um erro aqui sai caro.'
  }
  if (hours < 20) return 'Pode valer. Depende de quanto disso se repete sempre do mesmo jeito.'
  return 'Com esse tempo, vale desenhar o processo e ver quais etapas podem ser automáticas.'
}

export const describeEquation = ({ occurrences, minutes, period }: Workload): string => {
  const times = `${formatNumber(occurrences)} ${pluralize(occurrences, 'vez', 'vezes')}`
  const duration = `${minutes} ${pluralize(minutes, 'minuto', 'minutos')}`
  return `${times} × ${duration}${period === 'month' ? '' : ' × 4,33 semanas por mês'}`
}

export const describeMonthlyCost = (hourlyCost: number, hours: number): string => {
  const total = (hourlyCost * hours).toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
    maximumFractionDigits: 0
  })
  return `Cerca de ${total} por mês em horas de trabalho`
}
