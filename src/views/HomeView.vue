<script setup lang="ts">
import CasesSection from '@/components/landing/CasesSection.vue'
import ClosingSection from '@/components/landing/ClosingSection.vue'
import CommitmentsSection from '@/components/landing/CommitmentsSection.vue'
import FaqSection from '@/components/landing/FaqSection.vue'
import HoursCalculator from '@/components/landing/HoursCalculator.vue'
import HowWeWorkSection from '@/components/landing/HowWeWorkSection.vue'
import IntroSection from '@/components/landing/IntroSection.vue'
import LandingHeader from '@/components/landing/LandingHeader.vue'
import ProcessExamples from '@/components/landing/ProcessExamples.vue'
import SectionDivider from '@/components/landing/SectionDivider.vue'
import { useHoursCalculator } from '@/composables/landing/useHoursCalculator'
import { sectionIds } from '@/data/landing/navigation'

const calculator = useHoursCalculator()
</script>

<template>
  <div>
    <div class="hero-band">
      <LandingHeader />
    </div>
    <main :id="sectionIds.content">
      <div class="hero-band">
        <IntroSection />
        <ProcessExamples @select="calculator.selectTask" />
      </div>
      <SectionDivider name="indigoToWhite" />
      <CasesSection />
      <SectionDivider name="whiteToIce" />
      <HoursCalculator :calculator="calculator" />
      <SectionDivider name="iceToWhite" />
      <HowWeWorkSection />
      <SectionDivider name="whiteToNight" />
      <CommitmentsSection />
      <SectionDivider name="nightToIce" />
      <FaqSection />
      <SectionDivider name="iceToIndigo" />
      <ClosingSection />
      <SectionDivider name="indigoToFooter" />
    </main>
  </div>
</template>
