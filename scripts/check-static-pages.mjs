/**
 * Checks the HTML that the build wrote, so a page without content or without
 * its own title never reaches the search engines.
 */
import assert from 'node:assert/strict'
import { readFile, readdir } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'

const site = 'https://www.lecabe.com.br'
const dist = new URL('../dist/', import.meta.url)
const read = path => readFile(fileURLToPath(new URL(path, dist)), 'utf8')

const MIN_TEXT_LENGTH = 300
const MAX_DESCRIPTION_LENGTH = 200
/** A message key shown in place of its text, like "common.backToHome". */
const UNTRANSLATED_KEY =
  /\b(?:nav|breadcrumb|serviceUi|megamenu|footer|accessibility|ui|servicesPages|companyPages|privacy|terms|common|notFound)\.[a-zA-Z]+/

const capture = (html, pattern) => pattern.exec(html)?.[1] ?? ''

const describePage = html => {
  const body = html.slice(html.indexOf('<body>'))
  return {
    title: capture(html, /<title>([^<]*)<\/title>/),
    description: capture(html, /name="description" content="([^"]*)"/),
    robots: capture(html, /name="robots" content="([^"]*)"/),
    canonical: capture(html, /rel="canonical" href="([^"]*)"/),
    openGraphUrl: capture(html, /property="og:url" content="([^"]*)"/),
    structuredData: capture(html, /<script[^>]*application\/ld\+json"?>(.*?)<\/script>/s),
    mainHeadings: body.match(/<h1[\s>]/g)?.length ?? 0,
    text: body.replace(/<(script|style)[\s\S]*?<\/\1>/g, ' ').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ')
  }
}

const checkContent = (name, { title, description, mainHeadings, text }) => {
  assert.ok(title, `${name}: missing title`)
  assert.ok(description, `${name}: missing description`)
  assert.ok(description.length <= MAX_DESCRIPTION_LENGTH, `${name}: description is too long`)
  assert.equal(mainHeadings, 1, `${name}: expected one h1`)
  assert.ok(text.length >= MIN_TEXT_LENGTH, `${name}: almost no text in the HTML`)
  assert.doesNotMatch(`${title} ${description} ${text}`, UNTRANSLATED_KEY, `${name}: untranslated text`)
}

const assertUnique = (pages, field) => {
  const values = pages.map(page => page[field])
  const repeated = values.filter((value, index) => values.indexOf(value) !== index)
  assert.deepEqual(repeated, [], `Pages share the same ${field}`)
}

const addressOf = file => `${site}/${file.replace(/\/?index\.html$/, '')}`

const sitemap = await read('sitemap.xml')
const listedAddresses = [...sitemap.matchAll(/<loc>([^<]*)<\/loc>/g)].map(([, address]) => address)
const files = (await readdir(fileURLToPath(dist), { recursive: true }))
  .map(file => file.replaceAll('\\', '/'))
  .filter(file => file.endsWith('.html'))

const pages = await Promise.all(
  files.map(async file => {
    const address = addressOf(file)
    return { address, isListed: listedAddresses.includes(address), ...describePage(await read(file)) }
  })
)
const listedPages = pages.filter(({ isListed }) => isListed)
const hiddenPages = pages.filter(({ isListed }) => !isListed)

assert.equal(listedPages.length, listedAddresses.length, 'The sitemap lists a page that was not built')
pages.forEach(page => checkContent(page.address, page))
assertUnique(pages, 'title')
assertUnique(pages, 'description')

for (const page of listedPages) {
  assert.equal(page.canonical, page.address, `${page.address}: wrong canonical`)
  assert.equal(page.openGraphUrl, page.address, `${page.address}: wrong og:url`)
  assert.equal(page.robots, '', `${page.address}: listed in the sitemap but closed to search engines`)
  assert.ok(JSON.parse(page.structuredData)['@graph'].length > 0, `${page.address}: no structured data`)
}
for (const page of hiddenPages) {
  assert.equal(page.robots, 'noindex', `${page.address}: out of the sitemap but open to search engines`)
}

for (const { address, isListed, title, text } of pages) {
  console.log(`${isListed ? 'listed' : 'hidden'} | ${address} | ${title} | ${text.length} characters`)
}
console.log(`Static pages checked: ${listedPages.length} listed, ${hiddenPages.length} hidden.`)
