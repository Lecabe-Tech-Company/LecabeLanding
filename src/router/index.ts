import { createRouter, type Router, type RouterHistory, type RouterScrollBehavior } from 'vue-router'
import DefaultLayout from '@/layouts/DefaultLayout.vue'
import { guides } from '@/data/guides'
import { sectionIds } from '@/data/landing/navigation'
import { homeHead } from '@/data/landing/seo'
import {
  companyPageHead,
  founderHead,
  hiddenFromSearch,
  notFoundHead,
  portuguesePageHead,
  servicePageHead,
  topLevelHead
} from '@/data/seo/pageHeads'
import { textPages } from '@/data/texts'
import type { PageHeadSource } from '@/utils/pageHead'
import type { ServiceId } from '@/types/service'

const ServiceView = () => import('../views/services/ServiceView.vue')

declare module 'vue-router' {
  interface RouteMeta {
    /** Set on the four service routes; selects the content ServiceView renders. */
    serviceId?: ServiceId
    /** How the page describes itself. Every page with a head is written as HTML at build time. */
    head?: PageHeadSource
    /** Language of pages that are not translated; the others follow the visitor's choice. */
    lang?: string
    /** Marks the pages that use the landing layout. */
    isLanding?: boolean
  }
}

/** Answers any address that no other route knows. */
export const NOT_FOUND_ROUTE = 'not-found'

/** Anchors of the previous home page that may still be linked from outside. */
const LEGACY_HOME_ANCHORS: Record<string, string> = {
  '#contact': `#${sectionIds.contact}`,
  '#faq': `#${sectionIds.faq}`,
  '#services': '/servicos'
}

const SECTION_OFFSET = 24

const scrollBehavior: RouterScrollBehavior = (to, from, savedPosition) => {
  if (savedPosition) return savedPosition

  const isSamePage = to.path === from.path && from.matched.length > 0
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
            meta: { head: () => homeHead },
            beforeEnter: to => LEGACY_HOME_ANCHORS[to.hash] ?? true
          },
          {
            path: guides.replaceSpreadsheet.path,
            name: 'guide-replace-spreadsheet',
            component: () => import('../views/guides/ReplaceSpreadsheetView.vue'),
            meta: { head: portuguesePageHead(guides.replaceSpreadsheet) }
          },
          {
            path: guides.customerBilling.path,
            name: 'guide-customer-billing',
            component: () => import('../views/guides/CustomerBillingView.vue'),
            meta: { head: portuguesePageHead(guides.customerBilling) }
          },
          {
            path: guides.purchaseInvoice.path,
            name: 'guide-purchase-invoice',
            component: () => import('../views/guides/PurchaseInvoiceView.vue'),
            meta: { head: portuguesePageHead(guides.purchaseInvoice) }
          },
          {
            path: guides.processExamples.path,
            name: 'guide-process-examples',
            component: () => import('../views/guides/ProcessExamplesView.vue'),
            meta: { head: portuguesePageHead(guides.processExamples) }
          },
          {
            path: 'acessibilidade',
            name: 'accessibility',
            component: () => import('../views/AccessibilityView.vue'),
            meta: { head: portuguesePageHead(textPages.accessibility) }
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
            component: () => import('../views/PrivacyPolicyView.vue'),
            meta: { head: topLevelHead('/politica-de-privacidade', 'privacy', 'privacy.title') }
          },
          {
            path: 'termos-de-servico',
            name: 'terms-of-service',
            component: () => import('../views/TermsOfServiceView.vue'),
            meta: { head: topLevelHead('/termos-de-servico', 'terms', 'terms.title') }
          },
          {
            path: 'servicos',
            name: 'services-overview',
            component: () => import('../views/services/ServicesOverviewView.vue'),
            meta: { head: topLevelHead('/servicos', 'servicesPages.overview', 'nav.services') }
          },
          // The four service pages share one data-driven view; `meta.serviceId`
          // selects which service's content it renders.
          {
            path: 'servicos/desenvolvimento-software',
            name: 'service-software',
            component: ServiceView,
            meta: {
              serviceId: 'software',
              head: servicePageHead('/servicos/desenvolvimento-software', 'software')
            }
          },
          {
            path: 'servicos/cloud',
            name: 'service-cloud',
            component: ServiceView,
            meta: {
              serviceId: 'cloud',
              head: servicePageHead('/servicos/cloud', 'cloud')
            }
          },
          {
            path: 'servicos/ux-design',
            name: 'service-ux',
            component: ServiceView,
            meta: {
              serviceId: 'ux',
              head: hiddenFromSearch(servicePageHead('/servicos/ux-design', 'ux'))
            }
          },
          {
            path: 'servicos/inteligencia-artificial',
            name: 'service-ai',
            component: ServiceView,
            meta: {
              serviceId: 'ai',
              head: servicePageHead('/servicos/inteligencia-artificial', 'ai')
            }
          },
          {
            path: 'empresa',
            name: 'company-overview',
            component: () => import('../views/company/CompanyOverviewView.vue'),
            meta: { head: topLevelHead('/empresa', 'companyPages.overview', 'nav.company') }
          },
          {
            path: 'empresa/sobre',
            name: 'company-about',
            component: () => import('../views/company/CompanyAboutView.vue'),
            meta: { head: companyPageHead('/empresa/sobre', 'about') }
          },
          {
            path: 'empresa/equipe',
            name: 'company-team',
            component: () => import('../views/company/CompanyTeamView.vue'),
            meta: { head: hiddenFromSearch(companyPageHead('/empresa/equipe', 'team')) }
          },
          {
            path: 'empresa/fundador',
            name: 'company-founder',
            component: () => import('../views/company/CompanyFounderView.vue'),
            meta: { head: founderHead }
          },
          {
            path: 'empresa/cultura',
            name: 'company-culture',
            component: () => import('../views/company/CompanyCultureView.vue'),
            meta: { head: hiddenFromSearch(companyPageHead('/empresa/cultura', 'culture')) }
          },
          {
            path: 'empresa/carreiras',
            name: 'company-careers',
            component: () => import('../views/company/CompanyCareersView.vue'),
            meta: { head: hiddenFromSearch(companyPageHead('/empresa/carreiras', 'careers')) }
          },
          {
            path: ':pathMatch(.*)*',
            name: NOT_FOUND_ROUTE,
            component: () => import('../views/NotFoundView.vue'),
            meta: { head: notFoundHead }
          }
        ]
      }
    ],
    scrollBehavior
  })

  return router
}
