<script setup lang="ts">
import { computed } from 'vue'
import ClosingSection from '@/components/landing/ClosingSection.vue'
import FaqSection from '@/components/landing/FaqSection.vue'
import LandingHeader from '@/components/landing/LandingHeader.vue'
import SectionDivider from '@/components/landing/SectionDivider.vue'
import { useWhatsapp } from '@/composables/useWhatsapp'
import { mailLink } from '@/data/landing/contact'
import { dividerBetween, type Tone } from '@/data/landing/dividers'
import { sectionIds } from '@/data/landing/navigation'
import type { Guide } from '@/types/guide'
import GuideIntro from './GuideIntro.vue'
import GuideSection from './GuideSection.vue'

const props = defineProps<{ guide: Guide }>()

const FAQ_TONE: Tone = 'ice'

const { whatsappLink } = useWhatsapp()
const whatsappUrl = computed(() => whatsappLink(props.guide.contact.whatsappMessage))
const mailUrl = computed(() => mailLink(props.guide.contact.mailSubject))

/** A divider shows only where the background changes. */
const dividerAfter = (tone: Tone, next: Tone) => (tone === next ? null : dividerBetween(tone, next))

const sections = computed(() =>
  props.guide.sections.map((section, index, all) => ({
    section,
    divider: dividerAfter(section.tone, all[index + 1]?.tone ?? FAQ_TONE)
  }))
)
</script>

<template>
  <div>
    <div class="hero-band">
      <LandingHeader />
    </div>
    <main :id="sectionIds.content">
      <div class="hero-band">
        <GuideIntro
          :name="guide.summary.name"
          :heading="guide.heading"
          :text="guide.intro"
          :whatsapp-url="whatsappUrl"
          :mail-url="mailUrl"
        />
      </div>
      <SectionDivider :name="dividerBetween('indigo', guide.sections[0].tone)" />
      <template
        v-for="{ section, divider } in sections"
        :key="section.id"
      >
        <GuideSection :section="section" />
        <SectionDivider
          v-if="divider"
          :name="divider"
        />
      </template>
      <FaqSection
        :title="guide.faq.title"
        :questions="guide.faq.questions"
        :note="guide.faq.note"
        :related="guide.related"
      />
      <SectionDivider :name="dividerBetween(FAQ_TONE, 'indigo')" />
      <ClosingSection
        :title="guide.invitation.title"
        :prompt="guide.invitation.prompt"
        :whatsapp-url="whatsappUrl"
        :mail-url="mailUrl"
      />
      <SectionDivider name="indigoToFooter" />
    </main>
  </div>
</template>
