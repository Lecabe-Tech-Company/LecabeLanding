<script setup lang="ts">
import { ref } from 'vue'
import { useSnapList } from '@/composables/landing/useSnapList'
import type { Project } from '@/data/landing/projects'
import StepControls from './StepControls.vue'

defineProps<{ projects: Project[] }>()

const list = ref<HTMLElement | null>(null)
const { current, isScrollable, goTo } = useSnapList(list)
</script>

<template>
  <ul
    ref="list"
    class="projects snap-list"
    :tabindex="isScrollable ? 0 : undefined"
  >
    <li
      v-for="project in projects"
      :key="project.title"
      class="drawn-line"
    >
      <div>
        <h3>{{ project.title }}</h3>
        <p class="projects__context">
          {{ project.context }}
        </p>
      </div>
      <div>
        <p>{{ project.work }}</p>
        <p
          v-if="project.result"
          class="projects__result"
        >
          <strong>{{ project.result.headline }}</strong><span>{{ project.result.detail }}</span>
        </p>
      </div>
    </li>
  </ul>
  <StepControls
    :current="current"
    :count="projects.length"
    previous-label="Projeto anterior"
    next-label="Próximo projeto"
    @go="goTo"
  />
</template>

<style scoped>
.projects {
  margin-top: 24px;
  border-bottom: 1px solid var(--line);
}

.projects li {
  display: grid;
  grid-template-columns: 1fr 1.7fr;
  gap: 12px 44px;
  padding: 28px 0;
}

.projects__context {
  color: var(--text-muted);
  font-size: 16px;
  margin-top: 6px;
}

.projects__result {
  margin-top: 8px;
}

.projects__result strong {
  color: var(--indigo);
  font: 600 24px/1.2 var(--font-display);
  margin-right: 8px;
}

@media (max-width: 699px) {
  .projects li {
    padding: 20px 18px 16px;
    background: var(--ice);
    --line-thickness: 4px;
    --line-color: var(--indigo-light);
    display: flex;
    flex-direction: column;
    gap: 12px;
  }

  .projects {
    display: grid;
    gap: 12px;
    margin-top: 14px;
    border: 0;
  }

  .projects .projects__result {
    margin-top: auto;
  }

  .projects .projects__result strong {
    display: block;
  }

  .projects li > div:last-child {
    display: flex;
    flex-direction: column;
    gap: 10px;
    flex: 1;
  }
}
</style>
