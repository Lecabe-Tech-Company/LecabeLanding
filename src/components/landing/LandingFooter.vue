<script setup lang="ts">
import { useAnalyticsConsent } from '@/composables/useAnalyticsConsent'
import { contact } from '@/data/landing/contact'
import LineIcon from '@/components/ui/LineIcon.vue'
import { accessibilityLink, footerNavigation } from '@/data/landing/navigation'
import BrandLogo from './BrandLogo.vue'

const { reopenBanner } = useAnalyticsConsent()
</script>

<template>
  <footer
    class="landing-footer"
    data-contact-place="rodape"
  >
    <div class="wrap">
      <BrandLogo
        word-color="#f4f6ff"
        symbol-color="#7476ff"
      />
      <p>Automação de processos administrativos, com ou sem IA.<br>Aguaí, SP</p>
      <p>
        <a
          :href="contact.whatsappUrl"
          target="_blank"
          rel="noopener noreferrer"
        >{{ contact.phoneLabel }}</a><br>
        <a :href="`mailto:${contact.email}`">{{ contact.email }}</a>
      </p>
      <p>
        <a
          :href="contact.companyLinkedin"
          target="_blank"
          rel="noopener noreferrer"
        >LinkedIn</a><br>
        <a
          :href="contact.companyInstagram"
          target="_blank"
          rel="noopener noreferrer"
        >Instagram</a>
      </p>
      <nav
        class="landing-footer__pages"
        aria-label="Outras páginas"
      >
        <RouterLink
          v-for="link in footerNavigation"
          :key="link.to"
          :to="link.to"
        >
          {{ link.label }}
        </RouterLink>
        <button
          type="button"
          @click="reopenBanner"
        >
          Preferências de cookies
        </button>
        <RouterLink
          class="landing-footer__accessibility"
          :to="accessibilityLink.to"
        >
          <LineIcon
            name="universalAccess"
            :size="26"
          />
          {{ accessibilityLink.label }}
        </RouterLink>
      </nav>
    </div>
  </footer>
</template>

<style scoped>
.landing-footer {
  position: relative;
  z-index: 1;
  background: var(--night);
  color: #d6daea;
  font-size: 16px;
}

.landing-footer .wrap {
  display: grid;
  grid-template-columns: 1.2fr 1.6fr 1.2fr 0.8fr;
  gap: 32px;
  padding-block: 48px;
}

.landing-footer a {
  text-underline-offset: 4px;
  display: inline-block;
  padding: 3px 0;
}

@media (min-width: 700px) and (max-width: 860px) {
  .landing-footer .wrap {
    grid-template-columns: 1fr 1fr;
  }

  .landing-footer .wrap > :nth-child(-n + 2) {
    grid-column: 1/-1;
  }
}

@media (max-width: 699px) {
  .landing-footer a {
    padding: 11px 0;
  }

  .landing-footer .wrap {
    grid-template-columns: max-content 1fr;
    gap: 12px 28px;
    padding-block: 28px 32px;
  }

  .landing-footer .wrap > :nth-child(-n + 2) {
    grid-column: 1/-1;
  }
}

@media (max-width: 1023px), (pointer: coarse) {
  .landing-footer a {
    padding: 11px 0;
    min-width: 44px;
  }
}

.landing-footer__pages {
  display: flex;
  flex-wrap: wrap;
  grid-column: 1 / -1;
  gap: 0 24px;
  padding-top: 20px;
  border-top: 1px solid #4a4d68;
}

.landing-footer .landing-footer__accessibility {
  display: inline-flex;
  align-items: center;
  gap: 8px;
}

.landing-footer__pages button {
  padding: 3px 0;
  border: 0;
  background: none;
  color: inherit;
  font: inherit;
  text-decoration: underline;
  text-underline-offset: 4px;
  cursor: pointer;
}

@media (max-width: 1023px), (pointer: coarse) {
  .landing-footer__pages button {
    padding: 11px 0;
  }
}

@media (max-width: 699px) {
  .landing-footer__pages {
    padding-top: 8px;
  }
}
</style>
