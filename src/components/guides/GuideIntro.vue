<script setup lang="ts">
import WhatsappCta from '@/components/landing/WhatsappCta.vue'

defineProps<{
  name: string
  heading: string
  text: string
  whatsappUrl: string
  mailUrl: string
}>()
</script>

<template>
  <section
    class="wrap guide-intro"
    data-contact-place="topo"
  >
    <nav
      class="guide-intro__path"
      aria-label="Você está em"
    >
      <RouterLink to="/">
        Início
      </RouterLink>
      <span aria-hidden="true">/</span>
      <span aria-current="page">{{ name }}</span>
    </nav>
    <h1>{{ heading }}</h1>
    <div>
      <p>{{ text }}</p>
      <div class="actions">
        <WhatsappCta
          :href="whatsappUrl"
          variant="outlined"
        >
          Conversar pelo WhatsApp
        </WhatsappCta>
        <a
          class="mail-link"
          :href="mailUrl"
        >ou escreva por e-mail</a>
      </div>
    </div>
  </section>
</template>

<style scoped>
section.guide-intro {
  display: grid;
  grid-template-columns: 1.25fr 1fr;
  gap: 20px clamp(36px, 5vw, 72px);
  align-items: end;
  padding-block: clamp(20px, 2.4vw, 36px) clamp(44px, 5vw, 76px);
}

.guide-intro__path {
  grid-column: 1/-1;
  display: flex;
  gap: 10px;
  align-items: center;
  font-size: 16px;
}

.guide-intro__path a {
  padding: 10px 0;
  text-underline-offset: 4px;
}

.guide-intro p {
  font-size: 20px;
  margin-bottom: 28px;
}

@media (min-width: 700px) and (max-width: 1023px) {
  .guide-intro p {
    font-size: 18px;
    margin-bottom: 24px;
  }
}

@media (max-width: 699px) {
  section.guide-intro {
    grid-template-columns: 1fr;
    gap: 12px;
    padding-block: 0 20px;
  }

  .guide-intro h1 {
    font-size: clamp(30px, 8.8vw, 40px);
  }

  .guide-intro p {
    font-size: 17px;
    margin-bottom: 18px;
  }

  .guide-intro .actions {
    flex-direction: column;
    align-items: stretch;
    gap: 0;
  }

  .guide-intro .mail-link {
    align-self: center;
  }

  .guide-intro .cta {
    justify-content: center;
    padding-inline: 28px 20px;
  }
}
</style>
