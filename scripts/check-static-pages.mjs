/**
 * Checks the HTML that the build wrote, so a page without content or without
 * its own title never reaches the search engines.
 */
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'

const site = 'https://www.lecabe.com.br'
const read = path => readFile(fileURLToPath(new URL(`../dist/${path}`, import.meta.url)), 'utf8')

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

const sitemap = await read('sitemap.xml')
const addresses = [...sitemap.matchAll(/<loc>([^<]*)<\/loc>/g)].map(([, address]) => address)
assert.ok(addresses.length > 0, 'The sitemap is empty')

const pages = await Promise.all(
  addresses.map(async address => {
    const file = `${address.slice(site.length + 1)}/index.html`.replace(/^\//, '')
    return { address, ...describePage(await read(file)) }
  })
)

for (const page of pages) {
  checkContent(page.address, page)
  assert.equal(page.canonical, page.address, `${page.address}: wrong canonical`)
  assert.equal(page.openGraphUrl, page.address, `${page.address}: wrong og:url`)
  assert.ok(JSON.parse(page.structuredData)['@graph'].length > 0, `${page.address}: no structured data`)
}
assertUnique(pages, 'title')
assertUnique(pages, 'description')

const notFoundHtml = await read('404.html')
const notFoundPage = describePage(notFoundHtml)
checkContent('404.html', notFoundPage)
assert.match(notFoundHtml, /name="robots" content="noindex"/, '404.html must stay out of the results')
assert.equal(notFoundPage.canonical, '', '404.html must not have a canonical address')

for (const { address, title, text } of pages) {
  console.log(`${address} | ${title} | ${text.length} characters of text`)
}
console.log(`Static pages checked: ${pages.length}, plus 404.html.`)
