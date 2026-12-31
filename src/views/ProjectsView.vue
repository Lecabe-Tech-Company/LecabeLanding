<script setup lang="ts">
import BrandLogo from '@/components/landing/BrandLogo.vue'
import FounderSection from '@/components/landing/FounderSection.vue'
import ProjectList from '@/components/landing/ProjectList.vue'
import SectionDivider from '@/components/landing/SectionDivider.vue'
import { sectionIds } from '@/data/landing/navigation'
import { consultancyProjects, inHouseProjects, projectStack } from '@/data/landing/projects'
</script>

<template>
  <main
    :id="sectionIds.content"
    class="projects-page"
  >
    <div class="hero-band">
      <div class="wrap projects-header">
        <RouterLink
          class="brand-link"
          to="/"
        >
          <BrandLogo />
        </RouterLink>
        <RouterLink
          class="projects-header__back"
          to="/"
        >
          Página inicial
        </RouterLink>
      </div>
      <div class="wrap projects-intro">
        <h1>Os projetos por trás da Lecabe</h1>
        <p>O que cada projeto resolveu e em que papel o fundador trabalhou, sem citar as empresas</p>
      </div>
    </div>
    <SectionDivider name="indigoToWhite" />
    <section>
      <div class="wrap">
        <h2>Por meio de uma consultoria</h2>
        <ProjectList :projects="consultancyProjects" />
        <h2 class="projects-page__second-title">
          Direto na equipe da empresa
        </h2>
        <ProjectList :projects="inHouseProjects" />
        <p class="projects-page__stack">
          {{ projectStack }}
        </p>
      </div>
    </section>
    <SectionDivider name="whiteToIce" />
    <FounderSection />
    <SectionDivider name="iceToFooter" />
  </main>
</template>

<style scoped>
.projects-header {
  display: flex;
  align-items: center;
  padding-block: 20px;
  gap: 20px;
}

.projects-header__back {
  font-weight: 600;
  text-underline-offset: 6px;
  padding: 12px 0;
  text-align: right;
}

.projects-intro {
  display: grid;
  grid-template-columns: 1.5fr 1fr;
  gap: 20px 64px;
  align-items: end;
  padding-block: clamp(36px, 5vw, 76px);
}

.projects-intro p {
  font-size: 20px;
}

.projects-page h2 {
  font-size: clamp(28px, 3vw, 40px);
}

.projects-page__second-title {
  margin-top: 64px;
}

.projects-page__stack {
  color: var(--text-muted);
  font-size: 16px;
  margin-top: 6px;
}

.projects-page .projects-page__stack {
  margin-top: 28px;
}

@media (max-width: 699px) {
  .projects-page h2 {
    font-size: clamp(26px, 7.5vw, 32px);
  }

  .projects-intro {
    grid-template-columns: 1fr;
  }

  .projects-page__second-title {
    margin-top: 0;
    padding-top: 48px;
  }

  .projects-header__back {
    font-size: 16px;
  }

  .projects-header {
    padding-block: 10px;
  }

  .projects-intro {
    padding-block: 16px 28px;
    gap: 10px;
  }

  .projects-intro p {
    font-size: 18px;
  }

  .projects-page .projects-page__stack {
    margin-top: 16px;
  }
}
</style>
