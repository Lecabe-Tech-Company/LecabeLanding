import { trackEvent } from './analytics'

/** Events marked as conversions in Google Analytics. Renaming one here breaks the reports there. */
const CONTACT_EVENTS = [
  { selector: 'a[href^="https://wa.me/"]', name: 'contact_whatsapp' },
  { selector: 'a[href^="mailto:"]', name: 'contact_email' }
]

/** Part of the page that holds the link, declared by its nearest `data-contact-place`. */
const placeOf = (link: Element): string =>
  link.closest<HTMLElement>('[data-contact-place]')?.dataset.contactPlace ?? 'conteudo'

/** Measures every contact link of the site in one place, including links added later. */
export const trackContactClicks = (): void => {
  document.addEventListener('click', ({ target }) => {
    if (!(target instanceof Element)) return

    CONTACT_EVENTS.forEach(({ selector, name }) => {
      const link = target.closest(selector)
      if (link) trackEvent(name, { contact_place: placeOf(link) })
    })
  })
}
