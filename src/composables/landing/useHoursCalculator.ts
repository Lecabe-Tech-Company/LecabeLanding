import { computed, reactive, ref } from 'vue'
import { calculatorTasks } from '@/data/landing/calculator'
import type { Period } from '@/data/landing/processes'
import { useWhatsapp } from '@/composables/useWhatsapp'
import {
  calculateMonthlyHours,
  formatRoundedHours,
  roundHours,
  type Workload
} from '@/utils/hoursCalculator'

/** Number inputs report an empty string while the visitor is clearing the field. */
export type NumberInput = number | ''

interface CalculatorForm {
  occurrences: NumberInput
  minutes: NumberInput
  period: Period
  hourlyCost: NumberInput
}

const toPositiveNumber = (value: NumberInput): number => Math.max(0, Number(value) || 0)

/**
 * State of the hours calculator. Picking a task fills in an example workload
 * until the visitor types their own numbers; from then on theirs are kept.
 */
export function useHoursCalculator() {
  const { whatsappLink } = useWhatsapp()
  const taskId = ref(calculatorTasks[0].id)
  const hasOwnNumbers = ref(false)
  const form = reactive<CalculatorForm>({
    occurrences: 0,
    minutes: 0,
    period: 'month',
    hourlyCost: ''
  })

  const task = computed(
    () => calculatorTasks.find(({ id }) => id === taskId.value) ?? calculatorTasks[0]
  )

  const selectTask = (id: string): void => {
    taskId.value = id
    if (task.value.workload && !hasOwnNumbers.value) Object.assign(form, task.value.workload)
  }

  const editWorkload = (changes: Partial<Omit<CalculatorForm, 'hourlyCost'>>): void => {
    hasOwnNumbers.value = true
    Object.assign(form, changes)
  }

  const workload = computed<Workload>(() => ({
    occurrences: toPositiveNumber(form.occurrences),
    minutes: toPositiveNumber(form.minutes),
    period: form.period
  }))

  const exactHours = computed(() => calculateMonthlyHours(workload.value))
  const hours = computed(() => roundHours(exactHours.value))
  const hourlyCost = computed(() => toPositiveNumber(form.hourlyCost))

  const whatsappUrl = computed(() => {
    const { occurrences, minutes, period } = workload.value
    return whatsappLink(
      `Olá! Fiz a conta no site: ${task.value.taskName}, ${occurrences} vezes por ${period === 'month' ? 'mês' : 'semana'}, ${minutes} minutos cada, cerca de ${formatRoundedHours(hours.value)} horas por mês. Quero conversar sobre esse processo.`
    )
  })

  selectTask(taskId.value)

  return {
    taskId,
    form,
    hasOwnNumbers,
    workload,
    exactHours,
    hours,
    hourlyCost,
    whatsappUrl,
    selectTask,
    editWorkload
  }
}

export type HoursCalculator = ReturnType<typeof useHoursCalculator>
