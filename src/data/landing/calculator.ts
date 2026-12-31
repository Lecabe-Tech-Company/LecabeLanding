import type { GlyphName } from './glyphs'
import { processExamples, type ProcessExample } from './processes'

export interface CalculatorTask {
  id: string
  label: string
  icon: GlyphName
  /** How the task is named inside the WhatsApp message. */
  taskName: string
  workload?: ProcessExample['workload']
}

export const calculatorTasks: CalculatorTask[] = [
  ...processExamples.map(({ id, label, icon, taskName, workload }) => ({
    id,
    label,
    icon,
    taskName,
    workload
  })),
  {
    id: 'outra',
    label: 'Outra tarefa',
    icon: 'other',
    taskName: 'uma tarefa que não está na lista'
  }
]
