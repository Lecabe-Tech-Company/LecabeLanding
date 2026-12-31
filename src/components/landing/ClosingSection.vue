<script setup lang="ts">
import { contact, mailLink, whatsappLinks } from '@/data/landing/contact'
import { sectionIds } from '@/data/landing/navigation'
import WhatsappCta from './WhatsappCta.vue'

withDefaults(
  defineProps<{
    title?: string
    prompt?: string
    whatsappUrl?: string
    mailUrl?: string
  }>(),
  {
    title: 'Qual processo mais cansa a sua equipe?',
    prompt: 'Conte em uma mensagem como o trabalho é feito hoje.',
    whatsappUrl: whatsappLinks.general,
    mailUrl: mailLink()
  }
)
</script>

<template>
  <section
    :id="sectionIds.contact"
    class="closing"
    data-contact-place="contato"
  >
    <div class="wrap">
      <h2>{{ title }}</h2>
      <p class="closing__prompt">
        {{ prompt }}
      </p>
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
        >Prefiro escrever por e-mail</a>
      </div>
      <p class="closing__hours">
        Atendemos de segunda a sexta, das 9h às 18h.
      </p>
      <p class="closing__founder">
        <b>Patrick Grilanda</b>, fundador da Lecabe e desenvolvedor de automação.
        <a
          :href="contact.founderLinkedin"
          target="_blank"
          rel="noopener noreferrer"
        >Ver o perfil no LinkedIn</a>
      </p>
    </div>
  </section>
</template>

<style scoped>
.closing {
  background: var(--indigo);
  color: #fff;
  position: relative;
  overflow: hidden;
}

.closing::before {
  content: '';
  position: absolute;
  inset: 0 0 0 60%;
  background: url('@/assets/landing/pattern.svg') 0 calc(var(--pattern-shift, 0) * 1px) / 400px 150px;
  clip-path: polygon(34% 0, 100% 0, 100% 100%, 0 100%);
  opacity: 0.7;
  mask-image: linear-gradient(transparent, #000 110px, #000 calc(100% - 90px), transparent);
}

.closing .wrap {
  position: relative;
}

.closing .wrap > * {
  max-width: 620px;
}

.closing .closing__prompt {
  margin: 20px 0 28px;
  font-size: 20px;
}

.closing .closing__hours {
  margin-top: 24px;
  font-size: 16px;
}

.closing .closing__founder {
  margin-top: 28px;
  padding-top: 20px;
  border-top: 1px solid #9a9cff;
  font-size: 18px;
}

.closing__founder a {
  font-weight: 600;
  text-underline-offset: 4px;
  white-space: nowrap;
}

.closing :focus-visible {
  outline-color: #fff;
}

@media (min-width: 700px) and (max-width: 860px) {
  .closing::before {
    inset: 0 0 0 66%;
  }

  .closing .wrap > * {
    max-width: 62%;
  }
}

@media (max-width: 699px) {
  .closing .cta {
    width: 100%;
    justify-content: center;
    padding-inline: 28px 20px;
  }

  .closing::before {
    inset: auto 0 0 0;
    height: 72px;
    mask-image: linear-gradient(#000 30%, transparent);
    clip-path: polygon(0 34px, 100% 0, 100% 100%, 0 100%);
  }

  .closing .wrap {
    padding-bottom: 84px;
  }

  .closing .closing__prompt {
    margin: 12px 0 18px;
    font-size: 18px;
  }

  .closing .closing__hours {
    margin-top: 8px;
  }

  .closing .closing__founder {
    margin-top: 16px;
    padding-top: 16px;
    font-size: 17px;
  }
}

@media (max-width: 1023px), (pointer: coarse) {
  .closing__founder a {
    padding-block: 12px;
  }
}
</style>
