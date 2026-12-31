<script setup lang="ts">
import { contact } from '@/data/landing/contact'
import WhatsappCta from './WhatsappCta.vue'
</script>

<template>
  <section
    class="founder"
    data-contact-place="fundador"
  >
    <div class="wrap two-columns">
      <h2>Quem fundou a Lecabe</h2>
      <div class="founder__bio">
        <p>
          Patrick Grilanda é o fundador da Lecabe e desenvolvedor de automação. Tem pós-graduação em
          Gestão Estratégica e Liderança pela FIAP e bacharelado em Engenharia da Computação pela
          Anhanguera.
        </p>
        <p>Um time de engenheiros trabalha com ele nos projetos da Lecabe.</p>
        <a
          class="more-link"
          :href="contact.founderLinkedin"
          target="_blank"
          rel="noopener noreferrer"
        >Ver o perfil no LinkedIn</a><br>
        <WhatsappCta>Conversar sobre um processo</WhatsappCta>
      </div>
    </div>
  </section>
</template>

<style scoped>
.founder {
  background: var(--ice);
}

.founder h2 {
  font-size: clamp(28px, 3vw, 40px);
}

.founder .two-columns {
  align-items: start;
}

.founder__bio p {
  margin-bottom: 16px;
  max-width: 56ch;
}

.founder__bio .more-link {
  margin: 0 0 20px;
}

@media (max-width: 699px) {
  .founder h2 {
    font-size: clamp(26px, 7.5vw, 32px);
  }

  .founder .two-columns {
    gap: 12px;
  }

  .founder__bio .cta {
    width: 100%;
    justify-content: center;
    padding-inline: 28px 14px;
  }
}
</style>
