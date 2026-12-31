/**
 * Checks what the site hands to Google Analytics, with a simulated browser and
 * no network: only after consent, only on the published site, and never
 * something the visitor typed.
 */
/* global window, document, Element -- simulated below */
import assert from 'node:assert/strict'
import { createServer } from 'vite'

const SITE = 'https://www.lecabe.com.br'
const WHATSAPP_LINK = 'https://wa.me/5511999999999?text=minha%20mensagem'

/** The commands of one page, in the shape Google's script reads them. */
const readCommands = () => {
  const commands = window.dataLayer ?? []
  commands.forEach(command =>
    assert.equal(Object.prototype.toString.call(command), '[object Arguments]')
  )
  return commands.map(command => [...command])
}

const simulateBrowser = ({ address, consent = null, referrer = '' }) => {
  const storage = new Map(consent ? [['lecabe_analytics_consent', consent]] : [])
  const listeners = {}
  const url = new URL(address)
  globalThis.window = { location: url }
  globalThis.Element = class {}
  globalThis.localStorage = {
    getItem: key => storage.get(key) ?? null,
    setItem: (key, value) => storage.set(key, value)
  }
  globalThis.document = {
    title: 'Entrada',
    referrer,
    cookie: '',
    createElement: () => ({}),
    head: { appendChild: () => {} },
    addEventListener: (name, listener) => {
      listeners[name] = listener
    }
  }
  return {
    clickOn: link => listeners.click({ target: link }),
    goTo: path => {
      window.location.href = new URL(path, url).href
      document.title = path
    }
  }
}

/** A link inside the closing section of a page. */
const contactLink = href => {
  const link = new Element()
  const section = { dataset: { contactPlace: 'contato' } }
  link.closest = selector => {
    if (selector === '[data-contact-place]') return section
    return href.startsWith(/\^="([^"]+)"/.exec(selector)[1]) ? link : null
  }
  return link
}

const vite = await createServer({ server: { middlewareMode: true }, appType: 'custom', logLevel: 'error' })

/** Opens the site as a new visit, since the modules keep the state of the current one. */
const openSite = async options => {
  vite.moduleGraph.invalidateAll()
  // The router asks for a complete browser when it finds one, so it is created before.
  delete globalThis.window
  delete globalThis.document
  const { createMemoryHistory } = await vite.ssrLoadModule('vue-router')
  const { createSiteRouter } = await vite.ssrLoadModule('/src/router/index.ts')
  const analytics = await vite.ssrLoadModule('/src/plugins/analytics.ts')
  const { rememberEntryPage } = await vite.ssrLoadModule('/src/plugins/pageViews.ts')
  const { trackContactClicks } = await vite.ssrLoadModule('/src/plugins/contactTracking.ts')
  const router = createSiteRouter(createMemoryHistory())
  const afterEach = []
  router.afterEach = listener => afterEach.push(listener)

  const browser = simulateBrowser(options)
  trackContactClicks()
  rememberEntryPage()
  analytics.enableAnalytics(router)
  return {
    ...browser,
    accept: () => analytics.setAnalyticsConsent('accepted', router),
    navigate: path => {
      const from = { path: window.location.pathname }
      browser.goTo(path)
      afterEach.forEach(listener => listener({ path: window.location.pathname }, from))
    }
  }
}

const events = () => readCommands().filter(([name]) => name === 'event')

/**
 * Pages that Google ends up counting: the one set when its tag starts, which the
 * tag counts by itself, and the one set before each `page_view` event.
 */
const countedPages = () => {
  const pages = []
  let address
  readCommands().forEach(([command, value]) => {
    if (command === 'set') address = value.page_location
    if (command === 'js' || (command === 'event' && value === 'page_view')) pages.push(address)
  })
  return pages
}

const cases = {
  'sends nothing before consent': async () => {
    const site = await openSite({ address: `${SITE}/` })
    site.clickOn(contactLink(WHATSAPP_LINK))
    assert.deepEqual(readCommands(), [])
  },
  'sends nothing from previews and local copies': async () => {
    for (const address of ['https://lecabe-landing-abc.vercel.app/', 'http://localhost:5173/']) {
      const site = await openSite({ address, consent: 'accepted' })
      site.accept()
      site.clickOn(contactLink(WHATSAPP_LINK))
      assert.deepEqual(readCommands(), [])
    }
  },
  'allows the measurement and never the ads': async () => {
    const site = await openSite({ address: `${SITE}/` })
    site.accept()
    const [, , consent] = readCommands().find(([name]) => name === 'consent')
    assert.deepEqual(consent, {
      analytics_storage: 'granted',
      ad_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied'
    })
  },
  'keeps the campaign tags and drops every other parameter': async () => {
    await openSite({
      address: `${SITE}/empresa?utm_source=linkedin&email=ana@exemplo.com&utm_campaign=perfil&q=texto#lugar`,
      consent: 'accepted'
    })
    assert.deepEqual(countedPages(), [`${SITE}/empresa?utm_source=linkedin&utm_campaign=perfil`])
  },
  'counts one page, with the tags of the entry, when consent comes on another one': async () => {
    const site = await openSite({ address: `${SITE}/?utm_source=instagram&nome=ana` })
    site.navigate('/empresa')
    site.accept()
    site.navigate('/servicos')
    assert.deepEqual(countedPages(), [
      `${SITE}/empresa?utm_source=instagram`,
      `${SITE}/servicos`
    ])
    assert.equal(events().length, 1)
  },
  'does not count a section of the same page as a visit': async () => {
    const site = await openSite({ address: `${SITE}/`, consent: 'accepted' })
    site.navigate('/#duvidas')
    assert.deepEqual(countedPages(), [`${SITE}/`])
  },
  'hides what was typed in an unknown address': async () => {
    await openSite({ address: `${SITE}/ana@exemplo.com`, consent: 'accepted' })
    assert.deepEqual(countedPages(), [`${SITE}/404`])
  },
  'cleans the previous address when it is from this site': async () => {
    await openSite({
      address: `${SITE}/empresa`,
      referrer: `${SITE}/servicos?nome=ana`,
      consent: 'accepted'
    })
    const [, view] = readCommands().find(([name]) => name === 'set')
    assert.equal(view.page_referrer, `${SITE}/servicos`)
  },
  'reports contact clicks with the place and nothing else': async () => {
    const site = await openSite({ address: `${SITE}/`, consent: 'accepted' })
    site.clickOn(contactLink(WHATSAPP_LINK))
    site.clickOn(contactLink('mailto:contato@lecabe.com.br?subject=texto'))
    assert.deepEqual(events(), [
      ['event', 'contact_whatsapp', { contact_place: 'contato' }],
      ['event', 'contact_email', { contact_place: 'contato' }]
    ])
  }
}

try {
  for (const [name, check] of Object.entries(cases)) {
    await check()
    console.log(`ok | ${name}`)
  }
} finally {
  await vite.close()
}
