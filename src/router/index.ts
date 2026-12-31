import { createRouter, type Router, type RouterHistory, type RouterScrollBehavior } from 'vue-router'
import DefaultLayout from '@/layouts/DefaultLayout.vue'
import { sectionIds } from '@/data/landing/navigation'
import { homeHead, projectsHead } from '@/data/landing/seo'
import { applyPageHead, defaultHead, type PageHead } from '@/utils/pageHead'
import type { ServiceId } from '@/types/service'

const ServiceView = () => import('../views/services/ServiceView.vue')

declare module 'vue-router' {
  interface RouteMeta {
    /** Set on the four service routes; selects the content ServiceView renders. */
    serviceId?: ServiceId
    /** Pages that describe themselves here are also written as static HTML at build time. */
    head?: PageHead
    /** Language of pages that are not translated; the others follow the visitor's choice. */
    lang?: string
    /** Marks the pages that use the landing layout. */
    isLanding?: boolean
  }
}

/** Anchors of the previous home page that may still be linked from outside. */
const LEGACY_HOME_ANCHORS: Record<string, string> = {
  '#contact': `#${sectionIds.contact}`,
  '#faq': `#${sectionIds.faq}`,
  '#services': '/servicos'
}

const SECTION_OFFSET = 24

const scrollBehavior: RouterScrollBehavior = (to, from, savedPosition) => {
  if (savedPosition) return savedPosition

  const isSamePage = to.path === from.path
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const jumps = prefersReducedMotion || (to.meta.isLanding && !isSamePage)
  const behavior = jumps ? 'instant' : 'smooth'

  if (to.hash) {
    // On phones each landing section fills the screen, so it starts at the very top.
    const isPhone = window.matchMedia('(max-width: 699px)').matches
    return { el: to.hash, top: to.meta.isLanding && !isPhone ? SECTION_OFFSET : 0, behavior }
  }
  return { top: 0, behavior }
}

export function createSiteRouter(history: RouterHistory): Router {
  const router = createRouter({
    history,
    routes: [
      {
        path: '/',
        component: () => import('../layouts/LandingLayout.vue'),
        meta: { isLanding: true, lang: 'pt-BR' },
        children: [
          {
            path: '',
            name: 'home',
            component: () => import('../views/HomeView.vue'),
            meta: { head: homeHead },
            beforeEnter: to => LEGACY_HOME_ANCHORS[to.hash] ?? true
          },
          {
            path: 'projetos',
            name: 'projects',
            component: () => import('../views/ProjectsView.vue'),
            meta: { head: projectsHead }
          }
        ]
      },
      {
        path: '/',
        component: DefaultLayout,
        children: [
          // TEMPORARILY DISABLED - Products routes (MarketplaceView and ProductDetailView)
          // { path: 'produtos', name: 'produtos', component: MarketplaceView },
          // { path: 'produtos/:id', name: 'product-detail', component: ProductDetailView },
          {
            path: 'politica-de-privacidade',
            name: 'privacy-policy',
            component: () => import('../views/PrivacyPolicyView.vue')
          },
          {
            path: 'termos-de-servico',
            name: 'terms-of-service',
            component: () => import('../views/TermsOfServiceView.vue')
          },
          {
            path: 'servicos',
            name: 'services-overview',
            component: () => import('../views/services/ServicesOverviewView.vue')
          },
          // The four service pages share one data-driven view; `meta.serviceId`
          // selects which service's content it renders.
          {
            path: 'servicos/desenvolvimento-software',
            name: 'service-software',
            component: ServiceView,
            meta: { serviceId: 'software' }
          },
          {
            path: 'servicos/cloud',
            name: 'service-cloud',
            component: ServiceView,
            meta: { serviceId: 'cloud' }
          },
          {
            path: 'servicos/ux-design',
            name: 'service-ux',
            component: ServiceView,
            meta: { serviceId: 'ux' }
          },
          {
            path: 'servicos/inteligencia-artificial',
            name: 'service-ai',
            component: ServiceView,
            meta: { serviceId: 'ai' }
          },
          {
            path: 'empresa',
            name: 'company-overview',
            component: () => import('../views/company/CompanyOverviewView.vue')
          },
          {
            path: 'empresa/sobre',
            name: 'company-about',
            component: () => import('../views/company/CompanyAboutView.vue')
          },
          {
            path: 'empresa/equipe',
            name: 'company-team',
            component: () => import('../views/company/CompanyTeamView.vue')
          },
          {
            path: 'empresa/fundador',
            name: 'company-founder',
            component: () => import('../views/company/CompanyFounderView.vue')
          },
          {
            path: 'empresa/cultura',
            name: 'company-culture',
            component: () => import('../views/company/CompanyCultureView.vue')
          },
          {
            path: 'empresa/carreiras',
            name: 'company-careers',
            component: () => import('../views/company/CompanyCareersView.vue')
          }
        ]
      }
    ],
    scrollBehavior
  })

  // Runs before the new page renders, so pages with their own SEO logic still have the last word.
  router.afterEach((to, from, failure) => {
    const isSamePage = to.path === from.path && from.matched.length > 0
    if (failure || isSamePage || typeof document === 'undefined') return
    applyPageHead(to.meta.head ?? { ...defaultHead, path: to.path })
  })

  return router
}
