import type { GlyphName } from './glyphs'

export interface WorkStage {
  title: string
  text: string
}

export const workStages: WorkStage[] = [
  {
    title: 'Conversa de 30 minutos',
    text: 'Você conta como o trabalho é feito hoje, e escolhemos juntos um processo para olhar de perto.'
  },
  {
    title: 'Mapa do processo',
    text: 'Marcamos cada etapa com a nossa indicação: automatizar, manter com a equipe ou deixar como está.'
  },
  {
    title: 'Primeiro processo automatizado',
    text: 'Escopo e valor são combinados antes de construir. Só começamos depois da sua aprovação.'
  },
  {
    title: 'Próximo processo, se fizer sentido',
    text: 'Você decide depois de ver o primeiro funcionando.'
  }
]

export interface MapEntry {
  icon: GlyphName
  step: string
  recommendation: 'automate' | 'keep-with-team' | 'leave-as-is'
}

export const recommendationLabels: Record<MapEntry['recommendation'], string> = {
  automate: 'Automatizar',
  'keep-with-team': 'Continua com a equipe',
  'leave-as-is': 'Deixar como está'
}

export const processMap: MapEntry[] = [
  { icon: 'inbox', step: 'Receber a nota', recommendation: 'automate' },
  { icon: 'compare', step: 'Comparar com o pedido', recommendation: 'automate' },
  { icon: 'decide', step: 'Decidir as diferenças', recommendation: 'keep-with-team' },
  { icon: 'system', step: 'Lançar no sistema', recommendation: 'automate' },
  { icon: 'document', step: 'Arquivar a via impressa', recommendation: 'leave-as-is' }
]
