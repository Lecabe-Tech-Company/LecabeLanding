<script setup lang="ts">
import { contact } from '@/data/landing/contact'
import { sectionIds, sectionLink } from '@/data/landing/navigation'
import BillingScene from './BillingScene.vue'
import WhatsappCta from './WhatsappCta.vue'
</script>

<template>
  <section
    class="wrap intro"
    data-contact-place="topo"
  >
    <div class="intro__copy">
      <h1>Tire sua operação da planilha, um processo por vez</h1>
      <p>
        A Lecabe automatiza processos administrativos de pequenas e médias empresas. É um serviço
        sob medida, com ou sem inteligência artificial.
      </p>
      <div class="actions">
        <WhatsappCta variant="outlined">
          Conversar pelo WhatsApp
        </WhatsappCta>
        <a
          class="mail-link"
          :href="`mailto:${contact.email}`"
        >ou escreva por e-mail</a>
      </div>
    </div>
    <BillingScene />
    <p class="intro__credentials">
      O fundador já fez projetos para <b>AB InBev</b> e <b>Instituto Sonho Grande</b>, pela
      consultoria <b>NTT Data</b>.
      <RouterLink :to="sectionLink(sectionIds.cases)">
        Ver resultados
      </RouterLink>
    </p>
  </section>
</template>

<style scoped>
section.intro {
  display: grid;
  grid-template-columns: 1.08fr 1fr;
  gap: 28px clamp(36px, 5vw, 72px);
  align-items: center;
  padding-block: clamp(28px, 3vw, 44px) clamp(36px, 4vw, 56px);
}

.intro .intro__copy {
  align-self: end;
}

.intro .intro__credentials {
  align-self: start;
}

.intro .intro__copy p {
  font-size: 20px;
  margin: 24px 0 28px;
  max-width: 44ch;
}

.intro .intro__credentials {
  font-size: 16px;
  line-height: 1.5;
  margin: 0;
  padding-top: 20px;
  border-top: 1px solid #9a9cff;
  max-width: 560px;
}

.intro__credentials a {
  white-space: nowrap;
  text-underline-offset: 4px;
  font-weight: 600;
}

@media (min-width: 700px) and (max-width: 1023px) {
  section.intro {
    gap: 20px 36px;
  }

  .intro .intro__copy p {
    font-size: 18px;
    margin: 20px 0 24px;
  }

  .intro .cta {
    padding-inline: 28px 24px;
  }
}

@media (max-width: 699px) {
  section.intro {
    grid-template-columns: 1fr;
    padding-block: 16px 28px;
    gap: 0;
  }

  .intro .intro__copy p {
    font-size: 18px;
    line-height: 1.45;
    margin: 14px 0 18px;
  }

  .intro .actions {
    flex-direction: column;
    align-items: stretch;
    gap: 0;
  }

  .intro .mail-link {
    align-self: center;
  }

  .intro .cta {
    width: 100%;
    justify-content: center;
    padding-inline: 28px 20px;
  }

  .intro .cta.cta--outlined {
    width: calc(100% - 6px);
  }

  .intro .intro__credentials {
    order: 1;
    margin-top: 12px;
    padding-top: 14px;
    line-height: 1.45;
  }
}

@media (max-width: 1023px), (pointer: coarse) {
  .intro__credentials a {
    padding-block: 12px;
  }
}
</style>
