<script setup lang="ts">
import { ref } from 'vue'
import { useIsPhone } from '@/composables/landing/useIsPhone'
import { whatsappLinks } from '@/data/landing/contact'
import { landingFaq, type Question } from '@/data/landing/faq'
import { sectionIds } from '@/data/landing/navigation'
import type { PageLink } from '@/types/content'
import NoWrapEmail from './NoWrapEmail'

withDefaults(
  defineProps<{ title?: string; questions?: Question[]; note?: string; related?: PageLink }>(),
  {
    title: 'Dúvidas comuns',
    questions: () => landingFaq,
    note: undefined,
    related: undefined
  }
)

const isPhone = useIsPhone()
const items = ref<HTMLDetailsElement[]>([])

/** On phones one answer opens at a time, so the section keeps fitting on the screen. */
const closeOthers = (event: Event): void => {
  const opened = event.currentTarget as HTMLDetailsElement
  if (!opened.open || !isPhone.value) return
  items.value.forEach(item => {
    if (item !== opened) item.open = false
  })
}
</script>

<template>
  <section
    :id="sectionIds.faq"
    class="faq"
    data-contact-place="duvidas"
  >
    <div class="wrap two-columns">
      <div class="faq__aside">
        <h2>{{ title }}</h2>
        <p>
          Não achou a sua?
          <a
            :href="whatsappLinks.question"
            target="_blank"
            rel="noopener noreferrer"
          >Pergunte pelo WhatsApp</a>
        </p>
      </div>
      <div>
        <details
          v-for="item in questions"
          :key="item.question"
          ref="items"
          class="drawn-line"
          @toggle="closeOthers"
        >
          <summary>
            <span class="desktop-only"><NoWrapEmail :text="item.question" /></span>
            <span class="mobile-only">{{ item.short?.question ?? item.question }}</span>
          </summary>
          <template v-if="item.short?.answer">
            <p class="desktop-only">
              {{ item.answer }}
            </p>
            <p class="mobile-only">
              {{ item.short.answer }}
            </p>
          </template>
          <p v-else>
            {{ item.answer }}
            <RouterLink
              v-if="item.link"
              :to="item.link.to"
            >
              {{ item.link.label }}
            </RouterLink>
          </p>
        </details>
        <p
          v-if="note"
          class="faq__note"
        >
          {{ note }}
        </p>
        <RouterLink
          v-if="related"
          class="more-link"
          :to="related.to"
        >
          {{ related.label }}
        </RouterLink>
      </div>
    </div>
  </section>
</template>

<style scoped>
.faq a {
  color: var(--indigo-dark);
  font-weight: 600;
  text-underline-offset: 4px;
}

.faq__aside p {
  margin-top: 16px;
}

.faq {
  background: var(--ice);
}

.faq .two-columns {
  grid-template-columns: 1fr 1.7fr;
}

details:last-of-type {
  border-bottom: 1px solid var(--line);
}

.faq__note {
  margin-top: 20px;
  font-size: 16px;
  color: var(--text-muted);
}

summary {
  cursor: pointer;
  font: 600 20px/1.3 var(--font-display);
  padding: 20px 44px 20px 0;
  position: relative;
  list-style: none;
}

summary::-webkit-details-marker {
  display: none;
}

summary::after {
  content: '';
  position: absolute;
  right: 6px;
  top: 29px;
  width: 16px;
  height: 8px;
  background: var(--indigo);
  clip-path: polygon(0 0, 100% 0, 50% 100%);
  translate: 0 var(--arrow-shift, 0);
}

details[open] summary::after {
  transform: rotate(180deg);
}

details p {
  padding: 0 44px 24px 0;
  max-width: 64ch;
}

@media (min-width: 700px) {
  .faq__aside {
    position: sticky;
    top: 32px;
    align-self: start;
  }
}

@media (prefers-reduced-motion: no-preference) {
  details::details-content {
    height: 0;
    overflow: clip;
    transition:
      height 0.28s var(--ease-out),
      content-visibility 0.28s allow-discrete;
  }

  details[open]::details-content {
    height: auto;
  }

  summary::after {
    transition: transform 0.28s var(--ease-out);
  }
}

@media (min-width: 700px) and (max-width: 1023px) {
  .faq .two-columns {
    grid-template-columns: 1fr 1.9fr;
  }
}

@media (max-width: 699px) {
  .faq .two-columns {
    grid-template-columns: 1fr;
    gap: 8px;
  }

  .faq__aside p {
    margin-top: 4px;
    font-size: 16px;
  }

  summary {
    font-size: 17px;
    line-height: 1.25;
    padding: 12px 32px 12px 0;
  }

  summary::after {
    top: 18px;
  }

  details p {
    font-size: 16px;
    line-height: 1.45;
    padding: 0 8px 12px 0;
  }
}

@media (max-width: 1023px), (pointer: coarse) {
  .faq__aside p a {
    padding-block: 12px;
  }
}
</style>
