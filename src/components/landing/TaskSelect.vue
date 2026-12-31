<script setup lang="ts">
import { computed, nextTick, ref } from 'vue'
import { gsap } from '@/animations/landing/gsap'
import { useMotionAllowed } from '@/composables/landing/useMotionAllowed'
import { calculatorTasks } from '@/data/landing/calculator'
import LineGlyph from './LineGlyph.vue'

const props = defineProps<{ modelValue: string; labelledBy: string }>()
const emit = defineEmits<{ 'update:modelValue': [taskId: string] }>()

const TYPE_AHEAD_RESET_MS = 600
const CLOSE_AFTER_BLUR_MS = 120

const motionAllowed = useMotionAllowed()
const isOpen = ref(false)
const activeIndex = ref(0)
const button = ref<HTMLButtonElement | null>(null)
const list = ref<HTMLElement | null>(null)
const selectedIndex = computed(() =>
  calculatorTasks.findIndex(({ id }) => id === props.modelValue)
)
const selectedTask = computed(() => calculatorTasks[selectedIndex.value])

let typed = ''
let typedTimer = 0

const optionId = (index: number): string => `tarefa-opcao-${index}`

const open = async (): Promise<void> => {
  if (isOpen.value) return
  isOpen.value = true
  activeIndex.value = selectedIndex.value
  await nextTick()
  if (!motionAllowed.value) return
  gsap.fromTo(
    list.value,
    { y: -6, opacity: 0 },
    { y: 0, opacity: 1, duration: 0.16, ease: 'power2.out' }
  )
}

const close = (): void => {
  isOpen.value = false
}

const closeAfterBlur = (): void => {
  window.setTimeout(close, CLOSE_AFTER_BLUR_MS)
}

const choose = (index: number): void => {
  close()
  if (index !== selectedIndex.value) emit('update:modelValue', calculatorTasks[index].id)
}

const chooseWithPointer = (index: number): void => {
  choose(index)
  button.value?.focus()
}

const lastIndex = calculatorTasks.length - 1
const destinations: Record<string, () => number> = {
  ArrowDown: () => Math.min(lastIndex, activeIndex.value + 1),
  ArrowUp: () => Math.max(0, activeIndex.value - 1),
  Home: () => 0,
  End: () => lastIndex
}

const jumpToTyped = async (letter: string): Promise<void> => {
  window.clearTimeout(typedTimer)
  typed += letter.toLowerCase()
  typedTimer = window.setTimeout(() => {
    typed = ''
  }, TYPE_AHEAD_RESET_MS)
  const match = calculatorTasks.findIndex(({ label }) => label.toLowerCase().startsWith(typed))
  if (match < 0) return
  await open()
  activeIndex.value = match
}

const handleKey = (event: KeyboardEvent): void => {
  const { key } = event
  if (key in destinations) {
    event.preventDefault()
    if (isOpen.value) activeIndex.value = destinations[key]()
    else void open()
  } else if (key === 'Enter' || key === ' ') {
    event.preventDefault()
    if (isOpen.value) choose(activeIndex.value)
    else void open()
  } else if (key === 'Escape' && isOpen.value) {
    event.stopPropagation()
    close()
  } else if (key === 'Tab' && isOpen.value) {
    choose(activeIndex.value)
  } else if (key.length === 1 && key.trim()) {
    void jumpToTyped(key)
  }
}
</script>

<template>
  <div class="task-select">
    <button
      id="tarefa"
      ref="button"
      type="button"
      class="task-select__button"
      role="combobox"
      aria-haspopup="listbox"
      aria-controls="tarefa-lista"
      :aria-expanded="isOpen"
      :aria-labelledby="`${labelledBy} tarefa`"
      :aria-activedescendant="isOpen ? optionId(activeIndex) : undefined"
      @click="isOpen ? close() : open()"
      @blur="closeAfterBlur"
      @keydown="handleKey"
    >
      <LineGlyph :name="selectedTask.icon" />
      <span>{{ selectedTask.label }}</span>
      <svg
        class="task-select__arrow"
        viewBox="0 0 16 16"
        aria-hidden="true"
      >
        <path d="M2 5L8 11L14 5" />
      </svg>
    </button>
    <ul
      v-show="isOpen"
      id="tarefa-lista"
      ref="list"
      class="task-select__list"
      role="listbox"
      :aria-labelledby="labelledBy"
      @pointerdown.prevent
    >
      <li
        v-for="(task, index) in calculatorTasks"
        :id="optionId(index)"
        :key="task.id"
        role="option"
        :aria-selected="index === selectedIndex"
        :class="{ 'is-active': index === activeIndex }"
        @pointermove="activeIndex = index"
        @click="chooseWithPointer(index)"
      >
        <LineGlyph :name="task.icon" />{{ task.label }}
      </li>
    </ul>
  </div>
</template>

<style scoped>
.task-select__button {
  background: #fff;
  border: 1.5px solid var(--control);
  border-radius: 8px;
  color: var(--night);
  transition:
    border-color 0.15s,
    box-shadow 0.15s;
  display: flex;
  align-items: center;
  gap: 12px;
  width: 100%;
  min-height: 60px;
  padding: 8px 16px;
  font: 500 18px/1.2 var(--font-text);
  text-align: left;
  cursor: pointer;
}

.task-select__button:hover {
  border-color: var(--indigo);
}

.task-select__button:focus-visible,
.task-select__button[aria-expanded='true'] {
  border-color: var(--indigo);
  box-shadow: 0 0 0 4px #d5d8ff;
  outline: none;
}

.task-select {
  position: relative;
}

.task-select__button .glyph,
.task-select__list .glyph {
  color: var(--indigo);
  width: 26px;
}

.task-select__button span {
  flex: 1;
}

.task-select__button .task-select__arrow {
  width: 16px;
  fill: none;
  stroke: var(--indigo-dark);
  stroke-width: 2.4;
  transition: transform 0.2s var(--ease-out);
}

.task-select__button[aria-expanded='true'] .task-select__arrow {
  transform: rotate(180deg);
}

.task-select__list {
  position: absolute;
  z-index: 5;
  left: 0;
  right: 0;
  top: calc(100% + 8px);
  background: #fff;
  border-radius: 8px;
  padding: 8px;
  box-shadow:
    0 0 0 1.5px var(--control),
    0 16px 32px #1e1e2f26;
}

.task-select__list[hidden] {
  display: none;
}

.task-select__list li {
  display: flex;
  align-items: center;
  gap: 12px;
  min-height: 52px;
  padding: 8px;
  border-radius: 6px;
  cursor: pointer;
  font-weight: 500;
}

.task-select__list li.is-active {
  background: #e9ebff;
}

.task-select__list li::after {
  content: '';
  margin-left: auto;
  width: 8px;
  height: 14px;
  border: solid var(--indigo);
  border-width: 0 3px 3px 0;
  transform: rotate(42deg) translate(-4px, -2px);
  opacity: 0;
}

.task-select__list li[aria-selected='true']::after {
  opacity: 1;
}

@media (max-width: 699px) {
  .task-select__button {
    min-height: 0;
    height: 48px;
  }
}
</style>
